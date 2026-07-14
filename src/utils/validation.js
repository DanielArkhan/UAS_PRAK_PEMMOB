export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const isValidPassword = (password) => {
  return typeof password === 'string' && password.length >= 6;
};

export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  if (!email) errors.email = 'Email wajib diisi';
  else if (!isValidEmail(email)) errors.email = 'Format email tidak valid';

  if (!password) errors.password = 'Password wajib diisi';
  else if (!isValidPassword(password)) errors.password = 'Password minimal 6 karakter';

  return { isValid: Object.keys(errors).length === 0, errors };
};

export const validateRegisterForm = ({ name, email, password, confirmPassword }) => {
  const errors = {};
  if (!name) errors.name = 'Nama wajib diisi';
  if (!email) errors.email = 'Email wajib diisi';
  else if (!isValidEmail(email)) errors.email = 'Format email tidak valid';

  if (!password) errors.password = 'Password wajib diisi';
  else if (!isValidPassword(password)) errors.password = 'Password minimal 6 karakter';

  if (confirmPassword !== password) errors.confirmPassword = 'Konfirmasi password tidak sesuai';

  return { isValid: Object.keys(errors).length === 0, errors };
};