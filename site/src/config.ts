// Switches for content that is built but stays hidden until Kristian approves it.
export const PRODUCTION = process.env.PRODUCTION === "1"; // npm run build:production

export const FORM_URL = "/api/send/";

// reCAPTCHA v2 checkbox site key (public); its secret goes in server/config.php
export const RECAPTCHA_SITE_KEY = "";
