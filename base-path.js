// Reads "basePath" from site.config.json and tidies it to the form /name/ (or /).
module.exports = function basePath(value = '/') {
  const name = String(value).trim().replace(/^\/+|\/+$/g, '');
  if (!/^[A-Za-z0-9._~-]*(\/[A-Za-z0-9._~-]+)*$/.test(name)) {
    throw new Error(`basePath in site.config.json should look like "/repository-name/", not "${value}"`);
  }
  return name ? `/${name}/` : '/';
};
