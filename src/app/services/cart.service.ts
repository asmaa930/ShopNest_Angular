import { computed, effect, Service, Signal, signal, WritableSignal } from '@angular/core';
import { ProductModel, CartProductModel } from '../models/product.model';

@Service()
export class CartService {
    //! ________________________ Properties ________________________

    public cartProducts: WritableSignal<CartProductModel[]> = signal<CartProductModel[]>([]);

    public totalPrice: Signal<number> = computed<number>(() => {

        return this.cartProducts().reduce((total, current) => {
            return total + (current.price * current.quantity);
        }, 0);
    });


    public totalItems: Signal<number> = computed<number>(() => {
        return this.cartProducts().reduce((total, current) => total + current.quantity, 0);
    });

    //! ________________________ Methods ________________________

    constructor() {
        let oldData = localStorage.getItem('cartProducts');

        if (oldData) {
            this.cartProducts.set(JSON.parse(oldData));
        } else {
            localStorage.setItem('cartProducts', JSON.stringify(this.cartProducts()));
        }

        effect(() => {
            localStorage.setItem('cartProducts', JSON.stringify(this.cartProducts()));
        });
    }

    //! ________________________

    public addCartProduct(product: ProductModel) {

        this.cartProducts.update((val) => {

            let isExist = this.cartProducts().some((item) => item.id == product.id);

            if (isExist) {

                return val.map((item) => {
                    if (item.id == product.id) {
                        item.quantity++;
                        return { ...item };
                        // return item;
                    }
                    return item;
                });

            } else {
                return [...val, { ...product, quantity: 1 }];

                // or
                // val.push({ ...product, quantity: 1 });
                // return [...val];
            }
        });
    }

    //! ________________________

    public subtractCartProduct(productId: number) {

        this.cartProducts.update((val) => {

            return val.map((item) => {
                if (item.id == productId) {
                    item.quantity--;
                    return { ...item };
                }
                return item;

            }).filter((item) => item.quantity > 0);
        });
    }

    //! ________________________

    public removeCartProduct(productId: number) {
        this.cartProducts.update((val) => val.filter((item) => item.id != productId));
    }
    
    //! ________________________

    public clearCart() {
        this.cartProducts.set([]);
    }

}
