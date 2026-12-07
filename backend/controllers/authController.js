const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { createNotification } = require('../services/notificationService');
const { getJwtSecret } = require('../config/jwt');

const generateToken = (id) => {
  return jwt.sign({ id }, getJwtSecret(), {
    expiresIn: '30d'
  });
};

// @desc   Register a new user
// @route  POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password, role: requestedRole = 'customer', phone = '' } = req.body;
    const SELF_REGISTER_ROLES = ['customer', 'seller'];
    if (!SELF_REGISTER_ROLES.includes(requestedRole)) {
      return res.status(403).json({
        success: false,
        message: 'Self-registration is restricted to customer or seller accounts.'
      });
    }
    const role = requestedRole;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists' });
    }

    const hashedPassword = await User.hashPassword(password);
    const newUser = await User.create({
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role,
      phone,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      addresses: [],
      sellerProfile: role === 'seller' ? {
        storeName: `${name}'s Store`,
        gstin: '29ABCDE1234F1Z5',
        status: 'approved',
        description: 'Quality authentic products on ShopSphere'
      } : undefined
    });

    // Create welcome notification
    await createNotification({
      userId: newUser._id || newUser.id,
      title: 'Welcome to ShopSphere! 🎉',
      message: 'Your account has been created successfully. Enjoy exploring 100+ categories and exclusive deals!',
      type: 'welcome',
      link: '/products'
    });

    const token = generateToken(newUser._id || newUser.id);
    const userSafe = { ...newUser };
    delete userSafe.password;

    res.status(201).json({
      success: true,
      message: 'Account registered successfully',
      token,
      user: userSafe
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Login user
// @route  POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await User.comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(user._id || user.id);
    const userSafe = { ...user };
    delete userSafe.password;

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: userSafe
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get current logged in user
// @route  GET /api/auth/me
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id || req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    const userSafe = { ...user };
    delete userSafe.password;
    res.json({ success: true, user: userSafe });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Update user profile
// @route  PUT /api/auth/profile
const updateProfile = async (req, res) => {
  try {
    const { name, phone, avatar } = req.body;
    const updates = {};

    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ success: false, message: 'Name cannot be empty' });
      }
      updates.name = name.trim();
    }
    if (phone !== undefined) updates.phone = String(phone).trim();
    if (avatar !== undefined) updates.avatar = String(avatar).trim();

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: 'No profile fields provided to update' });
    }

    const updated = await User.findByIdAndUpdate(
      req.user._id || req.user.id,
      updates,
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    const userSafe = { ...updated };
    delete userSafe.password;
    res.json({ success: true, message: 'Profile updated successfully', user: userSafe });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Manage saved addresses
// @route  POST /api/auth/addresses
const addAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id || req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const { fullName, pincode } = req.body;
    if (!fullName || !String(fullName).trim()) {
      return res.status(400).json({ success: false, message: 'Full name is required for address' });
    }
    if (!pincode || !/^\d{6}$/.test(String(pincode).trim())) {
      return res.status(400).json({ success: false, message: 'Please provide a valid 6-digit PIN code' });
    }

    const newAddress = {
      ...req.body,
      _id: 'addr_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
      fullName: String(fullName).trim(),
      pincode: String(pincode).trim(),
      isDefault: user.addresses && user.addresses.length === 0 ? true : Boolean(req.body.isDefault)
    };

    let addresses = user.addresses || [];
    if (newAddress.isDefault) {
      addresses = addresses.map(a => ({ ...a, isDefault: false }));
    }
    addresses.push(newAddress);

    const updated = await User.findByIdAndUpdate(
      req.user._id || req.user.id,
      { addresses },
      { new: true }
    );

    res.json({ success: true, message: 'Address added successfully', addresses: updated.addresses });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Update address
// @route  PUT /api/auth/addresses/:id
const updateAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id || req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    let addresses = [...(user.addresses || [])];
    const index = addresses.findIndex(a => a._id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Address not found' });
    }

    if (req.body.pincode !== undefined && !/^\d{6}$/.test(String(req.body.pincode).trim())) {
      return res.status(400).json({ success: false, message: 'Please provide a valid 6-digit PIN code' });
    }

    if (req.body.isDefault) {
      addresses = addresses.map(a => ({ ...a, isDefault: false }));
    }

    addresses[index] = { ...addresses[index], ...req.body, _id: addresses[index]._id };
    const updated = await User.findByIdAndUpdate(
      req.user._id || req.user.id,
      { addresses },
      { new: true }
    );

    res.json({ success: true, message: 'Address updated successfully', addresses: updated.addresses });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Delete address
// @route  DELETE /api/auth/addresses/:id
const deleteAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id || req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    const existing = user.addresses || [];
    if (!existing.some(a => a._id === req.params.id)) {
      return res.status(404).json({ success: false, message: 'Address not found' });
    }
    const addresses = existing.filter(a => a._id !== req.params.id);
    const updated = await User.findByIdAndUpdate(
      req.user._id || req.user.id,
      { addresses },
      { new: true }
    );
    res.json({ success: true, message: 'Address deleted successfully', addresses: updated.addresses });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Set default address
// @route  PUT /api/auth/addresses/:id/default
const setDefaultAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id || req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    const existing = user.addresses || [];
    if (!existing.some(a => a._id === req.params.id)) {
      return res.status(404).json({ success: false, message: 'Address not found' });
    }
    const addresses = existing.map(a => ({
      ...a,
      isDefault: a._id === req.params.id
    }));
    const updated = await User.findByIdAndUpdate(
      req.user._id || req.user.id,
      { addresses },
      { new: true }
    );
    res.json({ success: true, message: 'Default address set', addresses: updated.addresses });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress
};
