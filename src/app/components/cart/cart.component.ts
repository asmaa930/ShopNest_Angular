import { Component, DOCUMENT, inject, model, ModelSignal } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CartProductComponent } from '../cart-product/cart-product.component';
import { CurrencyPipe } from '@angular/common';

@Component({
    imports: [CartProductComponent, CurrencyPipe],
    selector: 'app-cart',
    styleUrl: './cart.component.scss',
    templateUrl: './cart.component.html',
})
export class CartComponent {

    //! ________________________ Properties ________________________

    public cartService = inject(CartService);

    public isCartOpened: ModelSignal<boolean> = model.required<boolean>();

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

    public closeCart() {
        this.isCartOpened.set(false);

        this.document.body.removeAttribute('style');

        // document.body.removeAttribute('style');
    }
}
