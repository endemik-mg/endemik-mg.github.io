export const WORK = [
  ['field-frog', 'Endemik Field School', 'Planned for 2027', 'Malagasy university students will spend ten days in the rainforest, learning field methods in Malagasy. Each student will then have three months of mentoring for a research project.', 'Selected students will attend free of charge. They’ll study lemurs, frogs, birds and plants and spend time with people who live beside the forest.'],
  ['ravenala', 'Nosy Ala', 'Planned for 2027', 'We plan to work with local families to grow small islands of native trees beside existing forest. Birds, bats and lemurs can carry seeds from one island to the next.', 'Families will raise seedlings and receive payment for each tree still alive after a year. We plan to label each island and show it on a public map.'],
  ['maki', 'Endemik wear', 'Now', 'Our first tee features the aye-aye, known in Malagasy as the aiay. Choose a classic or oversized fit. Each order supports our conservation work in Madagascar.'],
];

export const paths = ['/field-school/', '/nosy-ala/'];

export function enquiry(email, project) {
  const body = 'Hello ENDEMIK,\n\nCould you share the project outline, budget and work plan for ' + project + ', including how you plan to report progress?\n\nThank you.';
  return 'mailto:' + email + '?subject=' + encodeURIComponent(project + ' | Funding enquiry') + '&body=' + encodeURIComponent(body);
}
