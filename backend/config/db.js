const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const DATA_DIR = path.join(__dirname, '..', 'data', 'store');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

class JsonCollection {
  constructor(name) {
    this.name = name;
    this.filePath = path.join(DATA_DIR, `${name}.json`);
    this.items = [];
    this.load();
  }

  load() {
    try {
      if (fs.existsSync(this.filePath)) {
        const raw = fs.readFileSync(this.filePath, 'utf8');
        this.items = JSON.parse(raw || '[]');
      } else {
        this.items = [];
        this.save();
      }
    } catch (err) {
      console.error(`[DataStore] Error loading collection ${this.name}:`, err.message);
      this.items = [];
    }
  }

  save() {
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(this.items, null, 2), 'utf8');
    } catch (err) {
      console.error(`[DataStore] Error saving collection ${this.name}:`, err.message);
    }
  }

  find(filter = {}) {
    return this.items.filter(item => {
      for (const key of Object.keys(filter)) {
        if (filter[key] !== undefined && item[key] !== filter[key]) {
          return false;
        }
      }
      return true;
    });
  }

  findOne(filter = {}) {
    return this.find(filter)[0] || null;
  }

  findById(id) {
    return this.items.find(item => (item._id || item.id) === String(id)) || null;
  }

  create(doc) {
    const now = new Date().toISOString();
    const newDoc = {
      _id: doc._id || 'doc_' + Math.random().toString(36).substring(2, 11) + Date.now().toString(36),
      ...doc,
      createdAt: doc.createdAt || now,
      updatedAt: now
    };
    this.items.unshift(newDoc);
    this.save();
    return newDoc;
  }

  findByIdAndUpdate(id, update, options = { new: true }) {
    const index = this.items.findIndex(item => (item._id || item.id) === String(id));
    if (index === -1) return null;
    
    const current = this.items[index];
    const updatedDoc = {
      ...current,
      ...update,
      _id: current._id || current.id,
      updatedAt: new Date().toISOString()
    };
    this.items[index] = updatedDoc;
    this.save();
    return updatedDoc;
  }

  findByIdAndDelete(id) {
    const index = this.items.findIndex(item => (item._id || item.id) === String(id));
    if (index === -1) return null;
    const deleted = this.items.splice(index, 1)[0];
    this.save();
    return deleted;
  }

  countDocuments(filter = {}) {
    return this.find(filter).length;
  }
}

const collections = {
  users: new JsonCollection('users'),
  products: new JsonCollection('products'),
  orders: new JsonCollection('orders'),
  carts: new JsonCollection('carts'),
  wishlists: new JsonCollection('wishlists'),
  reviews: new JsonCollection('reviews'),
  coupons: new JsonCollection('coupons'),
  notifications: new JsonCollection('notifications'),
  tickets: new JsonCollection('tickets')
};

let isConnectedMongo = false;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shopsphere';
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2000
    });
    isConnectedMongo = true;
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    isConnectedMongo = false;
    console.log(`[Database] MongoDB not reachable (${err.message}). Using persistent JSON Document Engine at ${DATA_DIR}`);
  }
};

module.exports = {
  connectDB,
  isConnectedMongo: () => isConnectedMongo,
  collections
};
