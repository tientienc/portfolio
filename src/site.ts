// The intro text on the home page.
export const site = {
  name: 'tientien',
  role: 'product designer, atlanta, ga',
  welcome: 'welcome to the portfolio of tientien',
  mantra: 'the mantra is to break stuff, build stuff, and have fun doing it',
};

// Prefix an internal path with the site's base path (e.g. "/portfolio/").
// Use this for every internal link so it works on GitHub Pages.
export const url = (path = '/') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
