const path = require('node:path');

module.exports = async function loader() {
  const callback = this.async();
  const { request } = this.getOptions();

  try {
    const { color } = await this.importModule(
      request === 'absolute' ? path.join(__dirname, 'lib', 'color.js') : '../lib/color.js'
    );
    callback(null, `body { color: ${color}; }`);
  } catch (error) {
    callback(error);
  }
};
