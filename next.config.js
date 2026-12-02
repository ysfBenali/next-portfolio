const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
});

module.exports = withPWA({
  images: {
    // 90 is used by the header avatar; Next.js 16 only allows 75 by default
    qualities: [75, 90],
  },
});
