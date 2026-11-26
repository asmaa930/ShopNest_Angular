export type ProductModel = {
    id: number;
    name: string;
    price: number;
    description: string;
    img: string[];
};

export type CartProductModel = ProductModel & {
    quantity: number;
};
