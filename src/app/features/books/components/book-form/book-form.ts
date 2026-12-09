import { ChangeDetectionStrategy, Component, effect, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { Book, BookPayload } from '../../models/book.model';

@Component({
  selector: 'app-book-form',
  imports: [ReactiveFormsModule],
  templateUrl: './book-form.html',
  styleUrl: './book-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookForm {
  /** When set, the form is in edit mode. */
  readonly book = input<Book | null>(null);
  readonly saving = input(false);

  readonly save = output<BookPayload>();
  readonly cancelEdit = output<void>();

  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(150)]],
    author: ['', [Validators.required, Validators.maxLength(150)]],
    isbn: ['', [Validators.required, Validators.pattern(/^[0-9Xx-]{10,17}$/)]],
    price: [0, [Validators.required, Validators.min(0)]],
    description: ['', [Validators.maxLength(500)]],
  });

  constructor() {
    // Fill the form when a book is selected for editing, clear it otherwise.
    effect(() => {
      const book = this.book();
      if (book) {
        this.form.setValue({
          title: book.title,
          author: book.author,
          isbn: book.isbn ?? '',
          price: book.price,
          description: book.description ?? '',
        });
      } else {
        this.form.reset();
      }
    });
  }

  protected isInvalid(control: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[control];
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { title, author, isbn, price, description } = this.form.getRawValue();
    this.save.emit({
      title: title.trim(),
      author: author.trim(),
      isbn: isbn.trim(),
      price: Number(price),
      description: description.trim(),
    });
  }

  /** Called by the parent after a successful create. */
  reset(): void {
    this.form.reset();
  }
}