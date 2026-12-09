import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-list',
  imports: [CurrencyPipe],
  templateUrl: './book-list.html',
  styleUrl: './book-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookList {
  readonly books = input.required<Book[]>();
  readonly loading = input(false);
  readonly selectedId = input<number | null>(null);

  readonly edit = output<Book>();
  readonly remove = output<Book>();
}