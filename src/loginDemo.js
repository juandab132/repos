
export function validarLogin(email, password) {
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passOk = typeof password === 'string' && password.length >= 8;
  return emailOk && passOk;
  return  
}
