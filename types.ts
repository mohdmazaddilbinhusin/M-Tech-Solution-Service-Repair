
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  startingPrice: string;
}

export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  rating: number;
  location: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
