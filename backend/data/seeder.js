const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const { connectDB } = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const Order = require('../models/Order');
const Notification = require('../models/Notification');
const Review = require('../models/Review');
const { allProducts, couponsList } = require('./seedData');

const seedData = async () => {
  try {
    console.log('[Seeder] Starting data population...');
    await connectDB();

    // 1. Create or ensure Demo Users
    const existingUsers = await User.find({});
    let adminUser = existingUsers.find(u => u.email === 'admin@shopsphere.com');
    let sellerUser = existingUsers.find(u => u.email === 'seller@shopsphere.com');
    let customerUser = existingUsers.find(u => u.email === 'customer@shopsphere.com');
    let deliveryUser = existingUsers.find(u => u.email === 'delivery@shopsphere.com');

    const hashedPassword = await User.hashPassword('admin123');
    const hashedSellerPass = await User.hashPassword('seller123');
    const hashedCustPass = await User.hashPassword('customer123');
    const hashedDelPass = await User.hashPassword('delivery123');

    if (!adminUser) {
      adminUser = await User.create({
        name: 'ShopSphere Administrator',
        email: 'admin@shopsphere.com',
        password: hashedPassword,
        role: 'admin',
        phone: '+91 98765 00001',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        addresses: [{
          fullName: 'ShopSphere HQ Operations',
          phone: '+91 98765 00001',
          street: 'Tower 4, Mindspace Business Park',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400051',
          type: 'Work',
          isDefault: true
        }]
      });
      console.log('✔ Admin user created: admin@shopsphere.com');
    }

    if (!sellerUser) {
      sellerUser = await User.create({
        name: 'Vogue Heritage Creations',
        email: 'seller@shopsphere.com',
        password: hashedSellerPass,
        role: 'seller',
        phone: '+91 98765 00002',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        sellerProfile: {
          storeName: 'Vogue Heritage India',
          gstin: '27AABCU9603R1ZM',
          description: 'Premier handloom textiles, ethnic apparel, and bespoke designer accessories.',
          status: 'approved',
          bankAccount: '91802004581290',
          ifsc: 'HDFC0001234'
        },
        addresses: [{
          fullName: 'Vogue Heritage Studio',
          phone: '+91 98765 00002',
          street: '12 Fashion Street, Shahpur Jat',
          city: 'New Delhi',
          state: 'Delhi',
          pincode: '110049',
          type: 'Work',
          isDefault: true
        }]
      });
      console.log('✔ Seller user created: seller@shopsphere.com');
    }

    if (!customerUser) {
      customerUser = await User.create({
        name: 'Aarav Sharma',
        email: 'customer@shopsphere.com',
        password: hashedCustPass,
        role: 'customer',
        phone: '+91 98765 43210',
        avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
        addresses: [
          {
            fullName: 'Aarav Sharma',
            phone: '+91 98765 43210',
            street: 'Flat 402, Sunshine Heights, Indiranagar',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560038',
            type: 'Home',
            isDefault: true
          },
          {
            fullName: 'Aarav Sharma (Office)',
            phone: '+91 98765 43210',
            street: 'Level 5, EcoWorld Technology Park, Outer Ring Road',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560103',
            type: 'Work',
            isDefault: false
          }
        ]
      });
      console.log('✔ Customer user created: customer@shopsphere.com');
    }

    if (!deliveryUser) {
      deliveryUser = await User.create({
        name: 'Vikram Singh (Courier Agent)',
        email: 'delivery@shopsphere.com',
        password: hashedDelPass,
        role: 'delivery',
        phone: '+91 98765 00004',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
        addresses: [{
          fullName: 'SphereLogistics Hub #12',
          phone: '+91 98765 00004',
          street: 'Plot 45, Okhla Industrial Area Phase 3',
          city: 'New Delhi',
          state: 'Delhi',
          pincode: '110020',
          type: 'Work',
          isDefault: true
        }]
      });
      console.log('✔ Delivery user created: delivery@shopsphere.com');
    }

    // 2. Populate Products if not present
    const existingProducts = await Product.find({});
    if (existingProducts.length < 100) {
      console.log(`[Seeder] Inserting ${allProducts.length} rich products...`);
      for (const p of allProducts) {
        // Assign some products to the seller store
        const isSellerItem = Math.random() > 0.6;
        await Product.create({
          ...p,
          sellerId: isSellerItem ? (sellerUser._id || sellerUser.id) : (adminUser._id || adminUser.id),
          sellerName: isSellerItem ? 'Vogue Heritage India' : 'ShopSphere Official Retail',
          approvalStatus: 'approved'
        });
      }
      console.log(`✔ Populated ${allProducts.length} products successfully!`);
    } else {
      console.log(`[Seeder] Products already populated (${existingProducts.length} items found).`);
    }

    // 3. Populate Coupons
    const existingCoupons = await Coupon.find({});
    if (existingCoupons.length === 0) {
      for (const c of couponsList) {
        await Coupon.create(c);
      }
      console.log(`✔ Populated ${couponsList.length} promotional coupons!`);
    }

    // 4. Create sample initial order for Customer demo
    const existingOrders = await Order.find({});
    if (existingOrders.length === 0) {
      const prods = await Product.find({}, { limit: 2 });
      if (prods.length >= 2) {
        await Order.create({
          orderNumber: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
          userId: customerUser._id || customerUser.id,
          customerName: customerUser.name,
          customerEmail: customerUser.email,
          customerPhone: customerUser.phone,
          items: [
            {
              productId: prods[0]._id || prods[0].id,
              title: prods[0].title,
              image: prods[0].images[0],
              price: prods[0].price,
              originalPrice: prods[0].mrp,
              quantity: 1,
              size: prods[0].sizes[0] || 'Standard',
              color: prods[0].colors[0] || 'Default',
              sellerId: prods[0].sellerId,
              subtotal: prods[0].price
            },
            {
              productId: prods[1]._id || prods[1].id,
              title: prods[1].title,
              image: prods[1].images[0],
              price: prods[1].price,
              originalPrice: prods[1].mrp,
              quantity: 1,
              size: prods[1].sizes[0] || 'Standard',
              color: prods[1].colors[0] || 'Default',
              sellerId: prods[1].sellerId,
              subtotal: prods[1].price
            }
          ],
          shippingAddress: customerUser.addresses[0],
          deliveryMethod: 'Standard',
          pricing: {
            subtotal: prods[0].price + prods[1].price,
            discount: 200,
            couponCode: 'WELCOME10',
            couponDiscount: Math.round((prods[0].price + prods[1].price) * 0.1),
            deliveryFee: 0,
            tax: Math.round((prods[0].price + prods[1].price) * 0.05),
            total: Math.round((prods[0].price + prods[1].price) * 0.95)
          },
          paymentMethod: 'UPI',
          paymentStatus: 'Paid',
          paymentDetails: {
            transactionId: 'UPI_TXN_' + Date.now(),
            upiId: 'aarav@okhdfcbank',
            paidAt: new Date()
          },
          orderStatus: 'Shipped',
          timeline: [
            {
              status: 'Order Placed',
              timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
              title: 'Order Confirmed',
              description: 'Your order has been verified and received by ShopSphere',
              updatedBy: 'System'
            },
            {
              status: 'Payment Confirmed',
              timestamp: new Date(Date.now() - 23 * 60 * 60 * 1000),
              title: 'Payment Successful',
              description: 'UPI payment verified successfully',
              updatedBy: 'Gateway'
            },
            {
              status: 'Processing',
              timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000),
              title: 'Order Picked & In QC',
              description: 'Items retrieved from warehouse and passed quality check',
              updatedBy: 'Warehouse'
            },
            {
              status: 'Packed',
              timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
              title: 'Package Sealed',
              description: 'Secure tamper-evident packaging completed',
              updatedBy: 'Fulfillment'
            },
            {
              status: 'Shipped',
              timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
              title: 'Handed Over to Courier',
              description: 'Package in transit with SphereLogistics Express (AWB: SPH-99281720)',
              updatedBy: 'Admin'
            }
          ],
          trackingInfo: {
            carrier: 'SphereLogistics Express',
            trackingNumber: 'SPH-99281720',
            estimatedDelivery: 'Tomorrow by 7:00 PM',
            liveLocation: 'In Transit: Bangalore Hub Outer Ring Road'
          },
          deliveryAgentId: deliveryUser._id || deliveryUser.id,
          deliveryAgentName: deliveryUser.name
        });
        console.log('✔ Created initial sample order for Customer demo.');
      }
    }

    // 5. Create initial Notifications
    const existingNotifs = await Notification.find({ userId: customerUser._id || customerUser.id });
    if (existingNotifs.length === 0) {
      await Notification.create({
        userId: customerUser._id || customerUser.id,
        title: 'Welcome to ShopSphere! 🛍️',
        message: 'Get Flat 10% OFF on your first purchase with coupon code WELCOME10.',
        type: 'welcome',
        link: '/products',
        read: false
      });
      await Notification.create({
        userId: customerUser._id || customerUser.id,
        title: 'Package Shipped! 🚚',
        message: 'Your order has been dispatched via SphereLogistics Express. Track your shipment in real-time.',
        type: 'order_shipped',
        link: '/orders',
        read: false
      });
      console.log('✔ Created sample notifications.');
    }

    console.log('[Seeder] Data seeding completed successfully! ✨');
  } catch (err) {
    console.error('[Seeder] Error during seeding:', err);
  }
};

if (require.main === module) {
  seedData().then(() => process.exit(0));
}

module.exports = seedData;
