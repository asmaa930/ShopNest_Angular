import { ProductModel } from "./product.model";

export type CategoriesModel = {
    Caps: ProductModel[],
    Bags: ProductModel[],
    Shoes: ProductModel[],
    Watches: ProductModel[],
};

// Union Type
export type CategoryNamesModel = 'Caps' | 'Bags' | 'Shoes' | 'Watches';

