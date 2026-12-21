const crypto = require('crypto');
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
        const parsed = JSON.parse(raw || '[]');
        this.items = Array.isArray(parsed) ? parsed : [];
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
    const tmpPath = `${this.filePath}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`;
    try {
      fs.writeFileSync(tmpPath, JSON.stringify(this.items, null, 2), 'utf8');
      fs.renameSync(tmpPath, this.filePath);
    } catch (err) {
      if (fs.existsSync(tmpPath)) {
        try { fs.unlinkSync(tmpPath); } catch (_) { /* ignore cleanup error */ }
      }
      console.error(`[DataStore] Error saving collection ${this.name}:`, err.message);
    }
  }

  find(filter = {}) {
    if (!filter || typeof filter !== 'object') return [...this.items];
    return this.items.filter(item => {
      for (const key of Object.keys(filter)) {
        if (!Object.prototype.hasOwnProperty.call(filter, key)) continue;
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
    if (id === undefined || id === null) return null;
    return this.items.find(item => String(item._id || item.id) === String(id)) || null;
  }

  create(doc) {
    const now = new Date().toISOString();
    const newDoc = {
      _id: doc._id || `doc_${crypto.randomBytes(8).toString('hex')}`,
      ...doc,
      createdAt: doc.createdAt || now,
      updatedAt: now
    };
    this.items.unshift(newDoc);
    this.save();
    return newDoc;
  }

  findByIdAndUpdate(id, update) {
    const index = this.items.findIndex(item => String(item._id || item.id) === String(id));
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
    const index = this.items.findIndex(item => String(item._id || item.id) === String(id));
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

const disconnectDB = async () => {
  if (isConnectedMongo) {
    await mongoose.disconnect();
    isConnectedMongo = false;
  }
};

module.exports = {
  connectDB,
  disconnectDB,
  isConnectedMongo: () => isConnectedMongo,
  JsonCollection,
  collections
};
