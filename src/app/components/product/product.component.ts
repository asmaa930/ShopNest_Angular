import { Component, computed, inject, input, InputSignal, Signal, signal } from '@angular/core';
import { ProductModel } from '../../models/product.model';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
    imports: [CurrencyPipe],
    selector: 'app-product',
    styleUrl: './product.component.scss',
    templateUrl: './product.component.html',
})
export class ProductComponent {

    //! ________________________ Properties ________________________

    public product: InputSignal<ProductModel> = input.required<ProductModel>();

    public isHover: boolean = false;
    // public IntoCart: boolean = false;

    public cartService = inject(CartService);

    public productQuantity: Signal<number | undefined> = computed<number | undefined>(() => {
        return (
            this.cartService.cartProducts()
                .find((item) => {
                    return item.id == this.product().id;
                })?.quantity
        );
    });

    //! ________________________ Methods ________________________

    public toggleCartProduct() {
        if (this.productQuantity()) {
            this.cartService.removeCartProduct(this.product().id);
        } else {
            this.cartService.addCartProduct(this.product());
        }
    }
}
