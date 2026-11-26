import { Component, DOCUMENT, inject } from '@angular/core';
import { ProductListComponent } from './components/product-list/product-list.component';
import { SelectCategoryComponent } from './components/select-category/select-category.component';
import { CartComponent } from './components/cart/cart.component';
import { CartService } from './services/cart.service';

@Component({
    imports: [ProductListComponent, SelectCategoryComponent, CartComponent],
    selector: 'app-root',
    styleUrl: './app.component.scss',
    templateUrl: './app.component.html',
})
export class AppComponent {

    public cartService = inject(CartService);

    public isCartOpen = false;

    // inject(DOCUMENT)
    // private document = inject(DOCUMENT);

    public openCart() {
        this.isCartOpen = true;

        document.body.setAttribute('style', 'overflow:hidden');

        // or
        // this.document.body.setAttribute('style', 'overflow:hidden');
    }

}
