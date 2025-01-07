export const genCaptchaHeader = (captcha: string) => {
  return {
    headers: {
      "X-Captcha-Token": captcha,
    },
  };
};
