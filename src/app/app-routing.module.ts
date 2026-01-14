import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookListComponent } from './book-list/book-list.component';
import { BookDetailsComponent } from './book-details/book-details.component';
import { WishlistComponent } from './wishlist/wishlist.component';

const routes: Routes = [
    { path: '', component: BookListComponent },
    { path: 'book/:id', component: BookDetailsComponent },
    { path: 'wishlist', component: WishlistComponent }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
