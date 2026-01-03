
import { Service, Review, GalleryImage } from './types';

export const BUSINESS_INFO = {
  name: "Hector The Barber",
  tagline: "Quality Cuts. Iconic Location.",
  address: "3100 S Hoover St, Los Angeles, CA 90007",
  phone: "+1 213-274-2748",
  hours: {
    tue_sat: "10:00 AM - 7:00 PM",
    sun_mon: "Closed"
  },
  instagram: "hector.the.barber",
  rating: 4.7,
  reviewCount: 353
};

export const SERVICES: Service[] = [
  { id: '1', name: 'Classic Haircut', description: 'Precision cut tailored to your head shape and hair type.', price: '$35+', duration: '30 min' },
  { id: '2', name: 'Beard Trim & Sculpt', description: 'Detailed beard grooming including edging and oil treatment.', price: '$20+', duration: '20 min' },
  { id: '3', name: 'The Signature Fade', description: 'Expertly blended skin fade or taper.', price: '$40+', duration: '45 min' },
  { id: '4', name: 'Senior/Student Special', description: 'Quality haircut at a discounted price for our USC community.', price: '$30+', duration: '30 min' },
  { id: '5', name: 'Buzz Cut', description: 'One length all over, clean and sharp.', price: '$20+', duration: '15 min' }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Manino Valdez',
    rating: 5,
    text: "Hector was an incredible and most blessed barber I know. I found him because my roommate told me about him and I 100% recommend it! It's inside of a bus so it feels more comfortable.",
    date: '2 months ago'
  },
  {
    id: 'r2',
    author: 'A S',
    rating: 5,
    text: "Awesome barber! I've been going to Hector for over a decade. He runs his shop out of a yellow school bus parked outside Trader Joe's. Appointment only now, so just give him a ring!",
    date: '3 months ago'
  },
  {
    id: 'r3',
    author: 'Sulaiman Mazhar',
    rating: 5,
    text: "Hector did a great job with my hair, he was very kind, and in a great spot right across from the fire station by USC. Highly recommend for his expertise.",
    date: '2 months ago'
  }
];

export const GALLERY: GalleryImage[] = [
  { url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=800', alt: 'Precision hair styling detail' },
  { url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800', alt: 'Classic barber grooming' },
  { url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800', alt: 'Sharp side fade' },
  { url: 'https://plus.unsplash.com/premium_photo-1661544284524-343c5453ef54?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHZpbnRhZ2UlMjBhc3RoZXRpYyUyMGJhcmJlciUyMGRvaW5nJTIwaGFpcmN1dHxlbnwwfHwwfHx8MA%3D%3D', alt: 'Vintage yellow vehicle vibe' },
  { url: 'https://images.unsplash.com/photo-1567894340315-735d7c361db0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBwZXJzb24lMjBiYXJiZXIlMjB0aHVtYnMlMjB1cHxlbnwwfHwwfHx8MA%3D%3D', alt: 'Textured hair styling' },
  { url: 'https://images.unsplash.com/photo-1532710093739-9470acff878f?auto=format&fit=crop&q=80&w=800', alt: 'Professional barber tools' }
];
