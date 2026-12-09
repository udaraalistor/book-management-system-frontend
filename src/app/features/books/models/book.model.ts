export interface Book {
  id: number;
  title: string;
  description: string;
  author: string;
  isbn: string;
  price: number;
}

/** Payload for create/update — the backend owns the id. */
export type BookPayload = Omit<Book, 'id'>;