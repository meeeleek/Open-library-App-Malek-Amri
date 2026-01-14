import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../services/book.service';
import { WishlistService } from '../services/wishlist.service';

@Component({
  selector: 'app-book-details',
  templateUrl: './book-details.component.html',
  styleUrls: ['./book-details.component.css'],
  standalone: false
})
export class BookDetailsComponent implements OnInit {
  bookId: string | null = null;
  book: any = null;
  error: string | null = null;
  isInWishlist = false;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService,
    private wishlistService: WishlistService,
    private router: Router
  ) { }

  ngOnInit() {
    // The route parameter for /book/:id is typically the full resource ID like /works/OL123W 
    // or just OL123W. The service expects just the suffix in some cases or full path.
    // Based on previous service code: `${this.apiUrl}${id}.json` -> id must start with /works/
    const idParam = this.route.snapshot.paramMap.get('id');

    // Check if id needs /works/ prefix
    this.bookId = idParam?.startsWith('/works/') ? idParam : `/works/${idParam}`;

    if (this.bookId) {
      this.bookService.getBookById(this.bookId).subscribe({
        next: (data) => {
          this.book = data;

          // MAP IMAGE: OpenLibrary 'works' API returns 'covers': [id, id, ...]
          if (this.book.covers && this.book.covers.length > 0) {
            this.book.cover_id = this.book.covers[0];
          }

          // Ensure key is set for wishlist (API might return 'key' field)
          if (!this.book.key) {
            this.book.key = this.bookId; // Fallback
          }

          this.checkWishlistStatus();
          this.error = null;
        },
        error: (err) => {
          this.error = "Erreur lors du chargement des détails du livre.";
          console.error(err);
        }
      });
    }
  }

  checkWishlistStatus() {
    if (this.book) {
      this.isInWishlist = this.wishlistService.isInWishlist(this.book.key);
    }
  }

  toggleWishlist() {
    if (!this.book) return;

    if (this.isInWishlist) {
      this.wishlistService.removeFromWishlist(this.book.key);
    } else {
      this.wishlistService.addToWishlist(this.book);
    }
    this.isInWishlist = !this.isInWishlist;
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
