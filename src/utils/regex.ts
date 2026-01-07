export const onlyNumberAndDot = /^[0-9.]+$/;
export const customDecimalRegex = (maxDecimal = 6) => {
  return new RegExp(`^-?\\d+(?:\\.\\d{0,${maxDecimal}})?`);
};
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email validation
export const passwordLengthRegex = /^.{8,16}$/; // 8-16 characters
export const passwordUppercaseRegex = /(?=.*[A-Z])/; // At least one uppercase letter
export const passwordLowercaseRegex = /(?=.*[a-z])/; // At least one lowercase letter
export const passwordNumberRegex = /(?=.*\d)/; // At least one number
export const passwordSpecialCharRegex =
  /(?=.*[!@#$%^&*(),.?":{}|<>[\]\\\/`~_\-+=;'’])/; //At least 1 special character

export const usernameRegex = /^[a-zA-Z0-9]+$/;
