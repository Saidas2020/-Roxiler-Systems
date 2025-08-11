const validator = require('validator');

function validateName(name) {
  if (!name) return false;
  return name.length >= 20 && name.length <= 60;
}

function validateAddress(address) {
  if (!address) return true; // optional
  return address.length <= 400;
}

function validatePassword(password) {
  if (!password) return false;
  if (password.length < 8 || password.length > 16) return false;
  if (!/[A-Z]/.test(password)) return false;
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return false;
  return true;
}

function validateEmail(email) {
  return validator.isEmail(email || '');
}

module.exports = { validateName, validateAddress, validatePassword, validateEmail };
