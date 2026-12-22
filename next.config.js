const loader = require.resolve('./loader.js');

// REQUEST=absolute shows the first error, REQUEST=relative shows the second.
const request = process.env.REQUEST ?? 'relative';

module.exports = {
  turbopack: {
    root: __dirname,
    rules: { '*.data.css': { loaders: [{ loader, options: { request } }] } },
  },
};
