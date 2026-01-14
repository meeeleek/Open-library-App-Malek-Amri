import { Component, OnInit } from '@angular/core';
import { WishlistService } from '../services/wishlist.service';
import { Book } from '../models/book.interface';
import { Router } from '@angular/router';

@Component({
    selector: 'app-wishlist',
    template: `
    <div class="container py-5 mt-5">
      <div class="d-flex align-items-center gap-3 mb-4">
        <h2 class="text-white fw-bold m-0" style="font-family: 'Georgia', serif;">My Wishlist</h2>
        <span class="badge bg-warning text-dark">{{ wishlist.length }} items</span>
      </div>

      <div *ngIf="wishlist.length === 0" class="text-center py-5">
        <div class="display-1 mb-3">🕸️</div>
        <h3 class="text-secondary">Your wishlist is empty</h3>
        <button class="btn btn-outline-warning mt-3 rounded-pill" (click)="goHome()">Browse Books</button>
      </div>

      <div class="row row-cols-2 row-cols-md-4 row-cols-lg-5 g-4">
        <div class="col" *ngFor="let book of wishlist">
          <div class="book-card h-100" (click)="viewDetails(book.key)">
            <div class="cover-container position-relative">
              <img *ngIf="book.cover_id" 
                   [src]="'https://covers.openlibrary.org/b/id/' + book.cover_id + '-M.jpg'" 
                   class="img-fluid" 
                   alt="{{ book.title }}">
              <div *ngIf="!book.cover_id" class="d-flex justify-content-center align-items-center h-100 bg-secondary text-white">
                <span>No Cover</span>
              </div>
              
              <!-- Remove Button -->
              <button class="btn btn-danger btn-sm position-absolute top-0 end-0 m-2 rounded-circle shadow"
                      style="width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;"
                      (click)="removeFromWishlist($event, book.key)"
                      title="Remove from wishlist">
                ✕
              </button>
            </div>
            
            <div class="book-info">
              <h3>{{ book.title }}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .book-card {
      background: transparent;
      border-radius: 12px;
      position: relative;
      transition: transform 0.3s ease;
      cursor: pointer;
      display: flex;
      flex-direction: column;
    }
    .book-card:hover {
      transform: scale(1.05);
      box-shadow: 0 0 25px rgba(255, 152, 0, 0.6);
      z-index: 10;
    }
    .cover-container {
      height: 280px;
      width: 100%;
      overflow: hidden;
      border-top-left-radius: 12px;
      border-top-right-radius: 12px;
      background: #111;
    }
    .cover-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .book-info {
      background-color: #162032;
      padding: 1rem;
      text-align: center;
      border-bottom-left-radius: 12px;
      border-bottom-right-radius: 12px;
      min-height: 70px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    h3 {
      font-family: 'Georgia', serif;
      font-size: 0.9rem;
      font-weight: 700;
      color: #ffb74d;
      margin: 0;
      line-height: 1.3;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `],
    standalone: false
})
export class WishlistComponent implements OnInit {
    wishlist: Book[] = [];

    constructor(private wishlistService: WishlistService, private router: Router) { }

    ngOnInit() {
        this.wishlistService.wishlist$.subscribe(books => {
            this.wishlist = books;
        });
    }

    removeFromWishlist(event: Event, bookId: string) {
        event.stopPropagation(); // Prevent card click
        this.wishlistService.removeFromWishlist(bookId);
    }

    viewDetails(id: string) {
        this.router.navigate(['/book', id]);
    }

    goHome() {
        this.router.navigate(['/']);
    }
}
