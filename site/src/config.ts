// Switches for content that is built but stays hidden until Kristian approves it.
export const PRODUCTION = process.env.PRODUCTION === '1'; // npm run build:production

export const flags = {
  insights: false, // /insights/, related articles, footer entry
  newsletter: false, // Allied Resources accordion
  questionnaire: false, // download block on Careers; needs the approved PDF in public/downloads/
  german: false, // EN · DE switch
};

export const FORM_ENDPOINT = ''; // URL that receives the Dialogue form (POST). Empty = the form sends nothing.
export const BOOKING_URL = ''; // EU-hosted booking tool; empty = no call slots on the confirmation page
