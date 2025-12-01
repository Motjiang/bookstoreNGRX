import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectAllBooks, selectError, selectLoading } from '../store/selector';
import { Book } from '../models/book';
import { createBook, deleteBook, loadBooks, updateBook } from '../store/action';
import { FormsModule } from '@angular/forms';
declare var bootstrap: any;

@Component({
  selector: 'app-book',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-5">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2>📚 Book Store</h2>
        <button
          class="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#bookModal"
          (click)="openCreate()"
        >
          Add New Book
        </button>
      </div>

      <!-- LOADING -->
      <div *ngIf="loading$ | async" class="text-center my-4">
        <div class="spinner-border" role="status"></div>
      </div>
      <!-- ERROR -->
      <div *ngIf="error$ | async as error" class="alert alert-danger">
        {{ error }}
      </div>
      <!-- BOOKS TABLE -->
      <table class="table table-striped shadow-sm">
        <thead class="table-dark">
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Price (R)</th>
            <th style="width: 150px;"></th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let book of books$ | async; trackBy: trackById">
            <td>{{ book.title }}</td>
            <td>{{ book.author }}</td>
            <td>{{ book.price | currency : 'ZAR' }}</td>
            <td>
              <button
                class="btn btn-sm btn-warning me-2"
                (click)="openEdit(book)"               
              >
                Edit
              </button>
              <button class="btn btn-sm btn-danger" (click)="delete(book.id)">
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <!-- BOOTSTRAP MODAL -->
      <div class="modal fade" id="bookModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <form (ngSubmit)="save()">
              <div class="modal-header">
                <h5 class="modal-title">
                  {{ isEdit ? 'Edit Book' : 'Add Book' }}
                </h5>
                <button
                  type="button"
                  class="btn-close"
                  data-bs-dismiss="modal"
                ></button>
              </div>
              <div class="modal-body">
                <div class="mb-3">
                  <label class="form-label">Title</label>
                  <input
                    type="text"
                    class="form-control"
                    [(ngModel)]="form.title"
                    name="title"
                    required
                  />
                </div>
                <div class="mb-3">
                  <label class="form-label">Author</label>
                  <input
                    type="text"
                    class="form-control"
                    [(ngModel)]="form.author"
                    name="author"
                    required
                  />
                </div>
                <div class="mb-3">
                  <label class="form-label">Price</label>
                  <input
                    type="number"
                    class="form-control"
                    [(ngModel)]="form.price"
                    name="price"
                    required
                  />
                </div>
              </div>
              <div class="modal-footer">
                <button
                  type="button"
                  class="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button type="submit" class="btn btn-success">
                  {{ isEdit ? 'Update' : 'Save' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './book.component.css',
})
export class BookComponent implements AfterViewInit {
  modal: any;
  private store = inject(Store);

  books$ = this.store.select(selectAllBooks);
  loading$ = this.store.select(selectLoading);
  error$ = this.store.select(selectError);

  form: Book = { id: 0, title: '', author: '', price: 0 };
  isEdit = false;

  ngOnInit() {
    this.store.dispatch(loadBooks());
  }

  ngAfterViewInit() {
    const modalEl = document.getElementById('bookModal');
    this.modal = new bootstrap.Modal(modalEl);
  }
  
 openCreate() {
    this.isEdit = false;
    this.form = { id: 0, title: '', author: '', price: 0 };
    this.modal.show();
  }

  openEdit(book: Book) {
    this.isEdit = true;
    this.form = { ...book };
    this.modal.show();
  }

  save() {
    if (this.isEdit) this.store.dispatch(updateBook({ book: this.form }));
    else this.store.dispatch(createBook({ book: this.form }));
  }

  delete(id: number) {
    if (confirm('Delete this book?')) this.store.dispatch(deleteBook({ id }));
  }

  trackById(index: number, book: Book) {
    return book.id;
  }
}
