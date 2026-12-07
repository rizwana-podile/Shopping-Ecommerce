const { isConnectedMongo, collections } = require('../config/db');

function createModel(collectionName, mongooseModel) {
  return {
    async find(filter = {}, options = {}) {
      if (isConnectedMongo() && mongooseModel) {
        let q = mongooseModel.find(filter);
        if (options.sort) q = q.sort(options.sort);
        if (options.skip) q = q.skip(options.skip);
        if (options.limit) q = q.limit(options.limit);
        return await q.lean();
      }

      const col = collections[collectionName];
      let results = col.items.filter(item => {
        for (const [key, val] of Object.entries(filter)) {
          if (val === undefined) continue;
          if (val && typeof val === 'object' && !Array.isArray(val)) {
            if (val.$in && Array.isArray(val.$in)) {
              if (!val.$in.includes(item[key])) return false;
            }
            if (val.$gte !== undefined && item[key] < val.$gte) return false;
            if (val.$lte !== undefined && item[key] > val.$lte) return false;
            if (val.$gt !== undefined && item[key] <= val.$gt) return false;
            if (val.$lt !== undefined && item[key] >= val.$lt) return false;
            if (val.$regex !== undefined) {
              let regex;
              try {
                regex = new RegExp(String(val.$regex), val.$options || 'i');
              } catch (_) {
                const escaped = String(val.$regex).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                regex = new RegExp(escaped, val.$options || 'i');
              }
              if (!regex.test(item[key] || '')) return false;
            }
          } else if (item[key] !== val) {
            return false;
          }
        }
        return true;
      });

      if (options.sort) {
        const [sortKey, sortDir] = typeof options.sort === 'object' 
          ? Object.entries(options.sort)[0] 
          : [options.sort.replace(/^-/, ''), options.sort.startsWith('-') ? -1 : 1];
        results.sort((a, b) => {
          const valA = a[sortKey];
          const valB = b[sortKey];
          if (valA < valB) return sortDir === -1 ? 1 : -1;
          if (valA > valB) return sortDir === -1 ? -1 : 1;
          return 0;
        });
      }

      const skip = options.skip || 0;
      const limit = options.limit || results.length;
      return results.slice(skip, skip + limit);
    },

    async findOne(filter = {}) {
      if (isConnectedMongo() && mongooseModel) {
        return await mongooseModel.findOne(filter).lean();
      }
      const results = await this.find(filter, { limit: 1 });
      return results[0] || null;
    },

    async findById(id) {
      if (isConnectedMongo() && mongooseModel) {
        return await mongooseModel.findById(id).lean();
      }
      return collections[collectionName].findById(id);
    },

    async create(doc) {
      if (isConnectedMongo() && mongooseModel) {
        const created = await mongooseModel.create(doc);
        return created.toObject();
      }
      return collections[collectionName].create(doc);
    },

    async findByIdAndUpdate(id, update, options = { new: true }) {
      if (isConnectedMongo() && mongooseModel) {
        return await mongooseModel.findByIdAndUpdate(id, update, options).lean();
      }
      return collections[collectionName].findByIdAndUpdate(id, update, options);
    },

    async findByIdAndDelete(id) {
      if (isConnectedMongo() && mongooseModel) {
        return await mongooseModel.findByIdAndDelete(id).lean();
      }
      return collections[collectionName].findByIdAndDelete(id);
    },

    async countDocuments(filter = {}) {
      if (isConnectedMongo() && mongooseModel) {
        return await mongooseModel.countDocuments(filter);
      }
      const results = await this.find(filter);
      return results.length;
    }
  };
}

module.exports = { createModel };
