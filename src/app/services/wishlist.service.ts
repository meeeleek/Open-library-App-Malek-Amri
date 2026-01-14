import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Book } from '../models/book.interface';

@Injectable({
    providedIn: 'root'
})
export class WishlistService {
    private storageKey = 'open_library_wishlist';
    private wishlistSubject = new BehaviorSubject<Book[]>([]);
    wishlist$ = this.wishlistSubject.asObservable();

    constructor() {
        this.loadWishlist();
    }

    private loadWishlist() {
        const saved = localStorage.getItem(this.storageKey);
        if (saved) {
            this.wishlistSubject.next(JSON.parse(saved));
        }
    }

    getWishlist(): Book[] {
        return this.wishlistSubject.getValue();
    }

    addToWishlist(book: Book) {
        const current = this.getWishlist();
        if (!this.isInWishlist(book.key)) {
            const updated = [...current, book];
            this.updateState(updated);
        }
    }

    removeFromWishlist(bookId: string) {
        const current = this.getWishlist();
        const updated = current.filter(b => b.key !== bookId);
        this.updateState(updated);
    }

    isInWishlist(bookId: string): boolean {
        return this.getWishlist().some(b => b.key === bookId);
    }

    private updateState(wishlist: Book[]) {
        this.wishlistSubject.next(wishlist);
        localStorage.setItem(this.storageKey, JSON.stringify(wishlist));
    }
}
