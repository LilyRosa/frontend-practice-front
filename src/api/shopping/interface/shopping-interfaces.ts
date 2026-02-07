export default interface ProductShopping {
  product: string;
  productGotten: boolean;
}

export default interface ProductShoppingCreate {
  product: string;
}

export default interface ProductShoppingOutput {
  id: number;
  product: string;
  productGotten: boolean;
}
