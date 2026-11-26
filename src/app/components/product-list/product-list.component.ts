import { Component, inject } from '@angular/core';
import { ProductComponent } from '../product/product.component';
import { AllProductsService } from '../../services/all-products.service';

@Component({
    imports: [ProductComponent],
    selector: 'app-product-list',
    styleUrl: './product-list.component.scss',
    templateUrl: './product-list.component.html',
})
export class ProductListComponent {

    //! ________________________ Properties ________________________

    public allProductsService = inject(AllProductsService);

}
