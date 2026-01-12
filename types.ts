export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  image?: string; // Data URL of the image
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}