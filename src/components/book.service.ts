import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from './models/book';

@Injectable({ providedIn: 'root' })
export class BookService {
  private api = 'https://localhost:7026/api/v1/books/';

  constructor(private http: HttpClient) {}

  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(`${this.api}get-all`);
  }

  addBook(book: Book): Observable<Book> {
    return this.http.post<Book>(`https://localhost:7026/api/v1/books/add`, book);
  }

  updateBook(book: Book): Observable<Book> {
    return this.http.put<Book>(`https://localhost:7026/api/v1/books/update/${book.id}`, book);
  }

  deleteBook(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}remove/${id}`);
  }

    getBook(id: number): Observable<Book> {
    return this.http.get<Book>(`${this.api}get-single/${id}`);
  }
}
