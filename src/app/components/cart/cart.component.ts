import { Component, inject, model, ModelSignal } from '@angular/core';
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

    public cartService = inject(CartService);

    public isCartOpened: ModelSignal<boolean> = model.required<boolean>();

    public closeCart() {
        this.isCartOpened.set(false);

        document.body.removeAttribute('style');
    }
}
