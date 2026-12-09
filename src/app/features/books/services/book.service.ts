import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { Book, BookPayload } from '../models/book.model';

/**
 * REST client for the Spring Boot Book API (/api/v1/book).
 * Write endpoints return no JSON body, so they are read as text and ignored.
 */
@Injectable({ providedIn: 'root' })
export class BookService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/book`;

  getAll(): Observable<Book[]> {
    return this.http.get<Book[]>(this.baseUrl);
  }

  getById(id: number): Observable<Book> {
    return this.http.get<Book>(`${this.baseUrl}/get_book_by_id/${id}`);
  }

  create(payload: BookPayload): Observable<void> {
    return this.http.post(this.baseUrl, payload, { responseType: 'text' }).pipe(map(() => undefined));
  }

  update(id: number, payload: BookPayload): Observable<void> {
    return this.http
      .put(`${this.baseUrl}/${id}`, payload, { responseType: 'text' })
      .pipe(map(() => undefined));
  }

  delete(id: number): Observable<void> {
    return this.http.delete(`${this.baseUrl}/${id}`, { responseType: 'text' }).pipe(map(() => undefined));
  }
}