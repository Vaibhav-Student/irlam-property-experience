/** '4-Bed Victorian Semi-Detached!' -> '4-bed-victorian-semi-detached' */
module.exports = function slugify(text = '') {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};
