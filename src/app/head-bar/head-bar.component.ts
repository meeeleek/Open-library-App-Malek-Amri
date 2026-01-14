import { Component, OnInit } from '@angular/core';
import { WishlistService } from '../services/wishlist.service';

@Component({
  selector: 'app-head-bar',
  templateUrl: './head-bar.component.html',
  styleUrls: ['./head-bar.component.css'],
  standalone: false
})
export class HeadBarComponent implements OnInit {
  wishlistCount = 0;

  constructor(private wishlistService: WishlistService) { }

  ngOnInit() {
    this.wishlistService.wishlist$.subscribe(list => {
      this.wishlistCount = list.length;
    });
  }
}
