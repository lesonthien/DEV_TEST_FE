export type CartType = {
  id: string;
  quantity: number;
  package: {
    productid: string;
    price_to_app: number;
  };
};
