export interface ProductShopping {
  product: string;
  productGotten: boolean;
}

export interface ProductShoppingCreate {
  product: string;
}

export interface ProductShoppingOutput {
  id: number;
  product: string;
  productGotten: boolean;
}
