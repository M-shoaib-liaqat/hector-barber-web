
export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface GalleryImage {
  url: string;
  alt: string;
}

export interface Appointment {
  date: Date;
  time: string;
  serviceId: string;
  userName: string;
  userPhone: string;
}
