import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { BookService } from '../book.service';
import * as BookActions from './action';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class BookEffects {
  private actions$ = inject(Actions);
  private service = inject(BookService);

  loadBooks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BookActions.loadBooks),
      mergeMap(() =>
        this.service.getBooks().pipe(
          map(books => BookActions.loadBooksSuccess({ books })),
          catchError(error =>
            of(BookActions.loadBooksFailure({ error: error.message }))
          )
        )
      )
    )
  );

  createBook$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BookActions.createBook),
      mergeMap(({ book }) =>
        this.service.addBook(book).pipe(
          map(newBook => BookActions.createBookSuccess({ book: newBook }))
        )
      )
    )
  );

  updateBook$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BookActions.updateBook),
      mergeMap(({ book }) =>
        this.service.updateBook(book).pipe(
          map(updatedBook =>
            BookActions.updateBookSuccess({ book: updatedBook })
          )
        )
      )
    )
  );

  deleteBook$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BookActions.deleteBook),
      mergeMap(({ id }) =>
        this.service.deleteBook(id).pipe(
          map(() => BookActions.deleteBookSuccess({ id }))
        )
      )
    )
  );
}
