import { Component, inject, input } from '@angular/core';
import { CartProductModel } from '../../models/product.model';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
    imports: [CurrencyPipe],
    selector: 'app-cart-product',
    styleUrl: './cart-product.component.scss',
    templateUrl: './cart-product.component.html',
})
export class CartProductComponent {

    public cartProduct = input.required<CartProductModel>();

    public cartService = inject(CartService);
}
