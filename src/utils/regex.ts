export const onlyNumberAndDot = /^[0-9.]+$/;
export const customDecimalRegex = (maxDecimal = 6) => {
  return new RegExp(`^-?\\d+(?:\\.\\d{0,${maxDecimal}})?`);
};
