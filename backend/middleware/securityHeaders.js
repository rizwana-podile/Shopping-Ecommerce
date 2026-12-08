const securityHeaders = (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-XSS-Protection', '0');
  next();
};

const getAllowedOrigins = (envValue = process.env.CORS_ORIGINS) => {
  if (!envValue || !envValue.trim()) {
    return ['http://localhost:5174', 'http://localhost:5173', 'http://127.0.0.1:5174'];
  }
  return envValue.split(',').map((o) => o.trim()).filter(Boolean);
};

module.exports = { securityHeaders, getAllowedOrigins };
