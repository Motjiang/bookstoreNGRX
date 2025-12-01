import { createAction, props } from '@ngrx/store';
import { Book } from '../models/book';

// LOAD
export const loadBooks = createAction('[Books] Load Books');
export const loadBooksSuccess = createAction(
  '[Books] Load Books Success',
  props<{ books: Book[] }>()
);
export const loadBooksFailure = createAction(
  '[Books] Load Books Failure',
  props<{ error: string }>()
);

// CREATE
export const createBook = createAction(
  '[Books] Create Book',
  props<{ book: Book }>()
);
export const createBookSuccess = createAction(
  '[Books] Create Book Success',
  props<{ book: Book }>()
);

// UPDATE
export const updateBook = createAction(
  '[Books] Update Book',
  props<{ book: Book }>()
);
export const updateBookSuccess = createAction(
  '[Books] Update Book Success',
  props<{ book: Book }>()
);

// DELETE
export const deleteBook = createAction(
  '[Books] Delete Book',
  props<{ id: number }>()
);
export const deleteBookSuccess = createAction(
  '[Books] Delete Book Success',
  props<{ id: number }>()
);
