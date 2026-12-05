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

    //! ________________________ Properties ________________________

    public cartService = inject(CartService);
    public isCartOpen = false;

    /*
    * DOCUMENT Injection Token:

    * Use inject(DOCUMENT) instead of the global document object
    * to support different rendering strategies (CSR / SSR / SSG)

    * - Angular provides the appropriate Document for each environment:
    *   Browser: The browser's DOM Document.
    *   SSR: A Document created using Domino.
    */

    private document = inject(DOCUMENT);

    //! ________________________ Methods ________________________

    public openCart() {
        this.isCartOpen = true;
        this.document.body.setAttribute('style', 'overflow:hidden');

        // or
        // document.body.setAttribute('style', 'overflow:hidden');
    }

}
