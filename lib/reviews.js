/* Customer reviews shown on the site.
   Add only real reviews that customers sent you (on WhatsApp, Facebook, etc.),
   with their permission. Newest first. Example:

   { name: 'Rova', city: 'Antananarivo', tee: 'Maky tee', stars: 5, text: 'Soft cotton and the print is sharp.', date: '2027-01-15' },
*/
export const REVIEWS = [
  { name: 'Angele', city: 'Fort Dauphin', tee: 'Stay Nosy tee', stars: 4, text: 'The whole experience was just amazing', date: '2026-12-09' },
];

/* Shown only while REVIEWS is empty, clearly labelled as a sample on the page.
   It is not a real customer and is not counted in any score. */
export const SAMPLE_REVIEW = {
  name: 'Sample customer',
  tee: 'Maky tee',
  stars: 5,
  text: 'This is an example of how a customer review will look here once the first tees are delivered.',
};
