import { createFeatureSelector, createSelector } from '@ngrx/store';
import { BookState } from './reducer';

export const selectBookState =
  createFeatureSelector<BookState>('books');

export const selectAllBooks = createSelector(
  selectBookState,
  state => state.books
);

export const selectLoading = createSelector(
  selectBookState,
  state => state.loading
);

export const selectBookById = (id: number) =>
  createSelector(selectBookState, state =>
    state.books.find(b => b.id === id)
  );

  export const selectError = createSelector(
  selectBookState,
  state => state.error
);

