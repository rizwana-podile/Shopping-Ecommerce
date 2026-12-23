const crypto = require('crypto');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { createModel } = require('./dataAdapter');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['customer', 'seller', 'admin', 'delivery'], 
    default: 'customer' 
  },
  phone: { type: String, default: '' },
  avatar: { type: String, default: '' },
  addresses: [{
    _id: { type: String, default: () => 'addr_' + crypto.randomUUID().slice(0, 12) },
    fullName: String,
    phone: String,
    street: String,
    city: String,
    state: String,
    pincode: String,
    type: { type: String, enum: ['Home', 'Work', 'Other'], default: 'Home' },
    isDefault: { type: Boolean, default: false }
  }],
  sellerProfile: {
    storeName: String,
    gstin: String,
    description: String,
    status: { type: String, enum: ['pending', 'approved', 'rejected', 'suspended'], default: 'approved' },
    bankAccount: String,
    ifsc: String
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const MongooseUser = mongoose.models.User || mongoose.model('User', userSchema);
const UserModel = createModel('users', MongooseUser);

UserModel.comparePassword = async function(enteredPassword, hashedPassword) {
  if (typeof enteredPassword !== 'string' || typeof hashedPassword !== 'string' || !hashedPassword) return false;
  return await bcrypt.compare(enteredPassword, hashedPassword);
};

UserModel.hashPassword = async function(password) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

module.exports = UserModel;
