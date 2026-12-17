// Switches for content that is built but stays hidden until Kristian approves it.
export const PRODUCTION = process.env.PRODUCTION === "1"; // npm run build:production

export const flags = {
  newsletter: false, // Allied Resources accordion
};

export const FORM_ENDPOINT = ""; // URL that receives the Dialogue form (POST). Empty = the form sends nothing.
export const PROFILE_ENDPOINT = ""; // URL that receives the Software Engineer Profile (POST). Empty = the form sends nothing.
export const MANAGEMENT_PROFILE_ENDPOINT = ""; // URL that receives the Operating Management Profile (POST). Empty = the form sends nothing.
