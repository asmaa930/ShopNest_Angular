import { Service, signal, WritableSignal } from '@angular/core';
import { CategoriesModel, CategoryNamesModel } from '../models/categories.model';
import { ProductModel } from '../models/product.model';

@Service()
export class AllProductsService {

    //! ________________________ Properties ________________________

    public products: CategoriesModel = {
        Caps: [
            { id: 1, name: 'Plain Cap', price: 300, description: 'Soft cotton cap with an adjustable strap for everyday wear.', img: ['caps/plain_cap_1.png', 'caps/plain_cap_2.png'] },
            { id: 2, name: 'Trucker Cap', price: 180, description: 'Breathable mesh-back cap that keeps you cool all day long.', img: ['caps/trucker_cap_1.png', 'caps/trucker_cap_2.png'] },
            { id: 3, name: 'Polo Cap', price: 350, description: 'Classic navy cap with a small embroidered polo logo detail.', img: ['caps/polo_cap_1.png', 'caps/polo_cap_2.png'] },
            { id: 4, name: 'NY Cap', price: 200, description: 'Black baseball cap with a bold embroidered NY logo design.', img: ['caps/ny_cap_1.png', 'caps/ny_cap_2.png'] },
        ],

        Bags: [
            { id: 5, name: 'Flap Bag', price: 600, description: 'Stylish flap-top backpack with a roomy front zip pocket.', img: ['bags/flap_backpack_1.png', 'bags/flap_backpack_2.png'] },
            { id: 6, name: 'Classic Bag', price: 200, description: 'Simple everyday backpack with a big front pocket for school.', img: ['bags/classic_backpack_1.png', 'bags/classic_backpack_2.png'] },
            { id: 7, name: 'Laptop Bag', price: 550, description: 'Large backpack with padded straps and a USB charging port.', img: ['bags/laptop_backpack_1.png', 'bags/laptop_backpack_2.png'] },
            { id: 8, name: 'Floral Bag', price: 380, description: 'Cute corduroy backpack with a soft and playful floral print.', img: ['bags/floral_backpack_1.png', 'bags/floral_backpack_2.png'] },
        ],

        Shoes: [
            { id: 9, name: 'Suede Loafers', price: 200, description: 'Soft beige suede loafers with a light cushioned slip-on sole.', img: ['shoes/loafer_shoe_1.png', 'shoes/loafer_shoe_2.png'] },
            { id: 10, name: 'Pink Dunks', price: 400, description: 'Low-top sneakers in white and pastel pink corduroy style.', img: ['shoes/nike_shoe_1.png', 'shoes/nike_shoe_2.png'] },
            { id: 11, name: 'Skate Sneakers', price: 300, description: 'Bold skate-style sneakers with oversized laces and padding.', img: ['shoes/vans_shoe_1.png', 'shoes/vans_shoe_2.png'] },
            { id: 12, name: 'Terrace Shoes', price: 350, description: 'White leather sneakers with black stripes and a gum sole.', img: ['shoes/samba_shoe_1.png', 'shoes/samba_shoe_2.png'] },
        ],

        Watches: [
            { id: 13, name: 'Dress Watch', price: 700, description: 'Elegant watch with a cream dial, date window and leather strap.', img: ['watches/patek_watch_1.png', 'watches/patek_watch_2.png'] },
            { id: 14, name: 'Smart Watch', price: 180, description: 'Smart watch with a bright display and a soft, comfy sport band.', img: ['watches/apple_watch_1.png', 'watches/apple_watch_2.png'] },
            { id: 15, name: 'Leather Watch', price: 200, description: 'Small gold-tone watch with clear numbers and a tan leather strap.', img: ['watches/timex_watch_1.png', 'watches/timex_watch_2.png'] },
            { id: 16, name: 'Steel Watch', price: 800, description: 'Stainless steel watch with a blue dial and a polished bracelet.', img: ['watches/rolex_watch_1.png', 'watches/rolex_watch_2.png'] },
        ],
    };

    public currentProducts: WritableSignal<ProductModel[]> = signal(this.products['Caps']);

    //! ________________________ Methods ________________________

    public updateCategory(category: CategoryNamesModel) {
        this.currentProducts.set(this.products[category]);
    }

}
