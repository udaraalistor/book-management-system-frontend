import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'books', pathMatch: 'full' },
  {
    path: 'books',
    title: 'Books | BookShelf',
    loadComponent: () =>
      import('./features/books/pages/books-page/books-page').then((m) => m.BooksPage),
  },
  { path: '**', redirectTo: 'books' },
];
