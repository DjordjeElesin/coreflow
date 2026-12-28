import { baseApi } from "@/api/baseApi";
import {
  type TPaginatedApiResponse,
  type TProduct,
  type TProductCategory,
  type TSortOrder,
  type TStockLevels,
} from "@/types";
import { unwrapResponse } from "@/utils/general";

export type TGetProductsParams = {
  page: number;
  search?: string;
  categoryId?: number;
  stock?: TStockLevels;
  sortBy?: string;
  sortOrder?: TSortOrder;
};

export type TCreateProductBody = {
  name: string;
  description: string;
  price: number;
  categoryId: number;
  stock?: number;
  brand?: string;
  discountPercentage?: number;
  images?: string[];
  warrantyInformation?: string;
  shippingInformation?: string;
  returnPolicy?: string;
};

export type TUpdateProductBody = Partial<Omit<TCreateProductBody, "images">>;

export const inventoryEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<
      TPaginatedApiResponse<TProduct[]>,
      TGetProductsParams
    >({
      query: (params) => {
        return { url: "/products", params };
      },
      providesTags: ["Products"],
    }),
    getProductById: builder.query<TProduct, { id?: string }>({
      query: ({ id }) => ({
        url: `/products/${id}`,
      }),
      transformResponse: unwrapResponse<TProduct>,
      providesTags: ["ProductDetails"],
    }),
    getProductCategories: builder.query<TProductCategory[], void>({
      query: () => ({ url: "/products/categories" }),
      transformResponse: unwrapResponse<TProductCategory[]>,
    }),
    createProduct: builder.mutation<TProduct, TCreateProductBody>({
      query: (body) => ({ url: "/products", method: "POST", body }),
      transformResponse: unwrapResponse<TProduct>,
      invalidatesTags: ["Products"],
    }),
    updateProduct: builder.mutation<
      TProduct,
      { id: number; body: TUpdateProductBody }
    >({
      query: ({ id, body }) => ({
        url: `/products/${id}`,
        method: "PATCH",
        body,
      }),
      transformResponse: unwrapResponse<TProduct>,
      invalidatesTags: ["Products", "ProductDetails"],
    }),
    deleteProduct: builder.mutation<void, number>({
      query: (id) => ({ url: `/products/${id}`, method: "DELETE" }),
      invalidatesTags: ["Products"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetProductCategoriesQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = inventoryEndpoints;
