/* Reunion Rumble settings. This is the only file to change when the accounts are ready.
   url:  the product's Gumroad link
   id:   its product ID (shown by the license key setting on the product)
   While every id is blank, the site is in preview mode: search engines are told to stay away,
   and the code TRY-IT unlocks the paid version. Both stop once an id is filled in.
   verify: Gumroad's license check address. Leave it alone.
   stats: the GoatCounter code for visitor counts. Blank turns counting off. */
const CONFIG = {
  plans: {
    mini: { name: 'Mini', price: '$4.99', url: 'https://reunionrumble.gumroad.com/l/mini', id: 'KOUwGyHTsYGoCkIwxxcWCQ==' },
    full: { name: 'The Full Reunion', price: '$19.99', url: 'https://reunionrumble.gumroad.com/l/full', id: 'CyCn45Lovtl9Bd4omPSvgw==' },
    all:  { name: 'Every Occasion', price: '$29.99', url: 'https://reunionrumble.gumroad.com/l/all', id: 'S_ghZYFXMLjCLT10krCYhQ==' }
  },
  showMini: true,
  verify: 'https://api.gumroad.com/v2/licenses/verify',
  maxUses: 10,
  email: 'reunionrumble@gmail.com',
  refunds: '30-day refunds on every plan.',
  instagram: 'https://www.instagram.com/reunionrumble/',
  tiktok: '',
  stats: 'reunionrumble'
};
