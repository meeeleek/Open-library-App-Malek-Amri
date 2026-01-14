import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookService } from '../services/book.service';
import { Book } from '../models/book.interface';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css'],
  standalone: false
})
export class BookListComponent implements OnInit {
  booksList: any[] = []; // Using any[] because API returns 'works' array which matches generic structure, but we treat items as Books
  loading = false;

  constructor(private bookService: BookService, private router: Router) { }

  ngOnInit() {
    this.loading = true;
    this.bookService.getBooks().subscribe((data) => {
      this.booksList = data.works;
      this.loading = false;
    });
  }

  onTitleSearch(title: string) {
    if (!title) {
      this.ngOnInit(); // Reset if empty
      return;
    }
    this.loading = true;
    this.bookService.searchByTitle(title).subscribe(data => {
      this.booksList = data.docs; // Search API returns 'docs'
      this.loading = false;
    });
  }

  onYearSearch(year: number) {
    if (!year) {
      return;
    }
    this.loading = true;
    this.bookService.searchByYear(year).subscribe(data => {
      this.booksList = data.docs;
      this.loading = false;
    });
  }

  onBookClick(book: Book) {
    this.router.navigate(['/book', book.key]);
  }
}
