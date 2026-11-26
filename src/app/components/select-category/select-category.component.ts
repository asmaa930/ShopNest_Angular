import { Component, inject, signal } from '@angular/core';
import { AllProductsService } from '../../services/all-products.service';
import { CategoryNamesModel } from '../../models/categories.model';

@Component({
    imports: [],
    selector: 'app-select-category',
    styleUrl: './select-category.component.scss',
    templateUrl: './select-category.component.html',
})
export class SelectCategoryComponent {

    //! ________________________ Properties ________________________

    public allProductsService = inject(AllProductsService);

    public categoriesName: CategoryNamesModel[] = ['Caps', 'Bags', 'Shoes', 'Watches'];

    public activeCategory = signal(this.categoriesName[0]);

    //! ________________________ Methods ________________________

    public selectCategory(category: CategoryNamesModel) {
        this.activeCategory.set(category);
        this.allProductsService.updateCategory(category);
    }
}


