export type TProductCategory = {
  id: number;
  name: string;
};

export type TProduct = {
  id: number;
  name: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  reserved: number;
  brand: string;
  sku: string;
  images: string[];
  thumbnail: string;
  createdAt: string;
  updatedAt: string;
  barCode: string;
  qrCode: string;
  warrantyInformation: string;
  shippingInformation: string;
  returnPolicy: string;
  category: TProductCategory;
};
