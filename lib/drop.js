import { asset, wa } from './contact';

export const launchPost = 'https://www.facebook.com/permalink.php?story_fbid=pfbid02gdtVGRpJSZZVf89qxLkJbWTdRFQxK2yCp926qfY6G6RPUtGX45gB4LKGkzmY4Zs8l&id=61597005871701';
export const fits = [
  { name: 'Classic', image: asset('/assets/img/aye-aye-classic.jpg'), alt: 'Front and back of the black ENDEMIK Aye-Aye tee on hangers' },
  { name: 'Oversized', image: asset('/assets/img/aye-aye-oversized.jpg'), alt: 'Model wearing the oversized ENDEMIK Aye-Aye tee, front and back' },
];

export function reserveDrop({ fit, size, quantity = 1, name, note }) {
  const greeting = name ? `Hi ENDEMIK! I'm ${name}.` : 'Hi ENDEMIK!';
  return wa([
    greeting,
    "I'd like to reserve the Drop 01 Aye-Aye tee.",
    `Fit: ${fit}`, `Size: ${size}`, `Quantity: ${quantity}`,
    'Could you confirm the price and availability?', note,
  ].filter(Boolean).join('\n'));
}
