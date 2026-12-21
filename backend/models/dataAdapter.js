const { isConnectedMongo, collections } = require('../config/db');

const safeRegexTest = (pattern, options, value) => {
  try {
    const safeOpts = typeof options === 'string' ? options.replace(/[^gimsuy]/g, '') : 'i';
    const regex = new RegExp(String(pattern), safeOpts);
    return regex.test(String(value ?? ''));
  } catch (_) {
    return String(value ?? '').toLowerCase().includes(String(pattern ?? '').toLowerCase());
  }
};

function createModel(collectionName, mongooseModel) {
  return {
    async find(filter = {}, options = {}) {
      if (isConnectedMongo() && mongooseModel) {
        let q = mongooseModel.find(filter);
        if (options.sort) q = q.sort(options.sort);
        if (options.skip) q = q.skip(Math.max(0, Number(options.skip) || 0));
        if (options.limit) q = q.limit(Math.max(0, Number(options.limit) || 0));
        return await q.lean();
      }

      const col = collections[collectionName];
      const results = col.items.filter(item => {
        for (const [key, val] of Object.entries(filter || {})) {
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
              if (!safeRegexTest(val.$regex, val.$options, item[key])) return false;
            }
          } else if (item[key] !== val) {
            return false;
          }
        }
        return true;
      });

      if (options.sort) {
        const entry = typeof options.sort === 'object'
          ? Object.entries(options.sort)[0]
          : [String(options.sort).replace(/^-/, ''), String(options.sort).startsWith('-') ? -1 : 1];
        if (entry) {
          const [sortKey, sortDir] = entry;
          results.sort((a, b) => {
            const valA = a[sortKey];
            const valB = b[sortKey];
            if (valA === valB) return 0;
            if (valA === undefined || valA === null) return sortDir === -1 ? 1 : -1;
            if (valB === undefined || valB === null) return sortDir === -1 ? -1 : 1;
            if (valA < valB) return sortDir === -1 ? 1 : -1;
            if (valA > valB) return sortDir === -1 ? -1 : 1;
            return 0;
          });
        }
      }

      const rawSkip = Number(options.skip);
      const skip = Number.isFinite(rawSkip) && rawSkip > 0 ? Math.floor(rawSkip) : 0;
      const rawLimit = Number(options.limit);
      const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.floor(rawLimit) : results.length;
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

module.exports = { createModel, safeRegexTest };
