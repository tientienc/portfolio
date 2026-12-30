// The intro text on the home page.
export const site = {
  name: 'tientien',
  role: 'product designer, atlanta, ga',
  welcome: 'welcome to the portfolio of tientien',
  // The dots beside the photos. Leave href empty until there is an address.
  links: [
    { name: 'github', href: 'https://github.com/tientienc' },
    { name: 'link two', href: '' },
    { name: 'link three', href: '' },
  ],
  mantra: 'the mantra is to break stuff, build stuff, and have fun doing it',
};

// Prefix an internal path with the site's base path (e.g. "/portfolio/").
// Use this for every internal link so it works on GitHub Pages.
export const url = (path = '/') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
