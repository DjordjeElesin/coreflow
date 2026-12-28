import { baseApi } from "@/api/baseApi";
import {
  type TPaginatedApiResponse,
  type TProduct,
  type TProductCategory,
  type TSortOrder,
  type TStockLevels,
} from "@/types";
import { onUpdateStockStarted } from "./productsEndpointHandlers";
import { unwrapResponse } from "@/utils/general";

export type TGetProductsParams = {
  page: number;
  search?: string;
  categoryId?: number;
  stock?: TStockLevels;
  sortBy?: string;
  sortOrder?: TSortOrder;
};

type TUpdateStockParams = {
  productId: number;
  stock: number;
};

export type TInventoryResponse = {
  products: TProduct[];
  total: number;
  skip: number;
  limit: number;
};

export const inventoryEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<
      TPaginatedApiResponse<TProduct[]>,
      TGetProductsParams
    >({
      query: (params) => {
        return { url: "/products", params };
      },
    }),
    updateStock: builder.mutation<TProduct, TUpdateStockParams>({
      query: ({ productId, stock }) => ({
        url: `/products/${productId}`,
        method: "PATCH",
        body: { stock },
      }),
      async onQueryStarted(
        { productId, stock },
        { dispatch, queryFulfilled, getState },
      ) {
        onUpdateStockStarted(
          { productId, stock },
          { dispatch, queryFulfilled, getState },
        );
      },
    }),
    getProductById: builder.query<TProduct, { id?: string }>({
      query: ({ id }) => ({
        url: `/products/${id}`,
      }),
      transformResponse: unwrapResponse<TProduct>,
    }),
    getProductCategories: builder.query<TProductCategory[], void>({
      query: () => ({ url: "/products/categories" }),
      transformResponse: unwrapResponse<TProductCategory[]>,
    }),
  }),
});

export const {
  useGetProductsQuery,
  useUpdateStockMutation,
  useGetProductByIdQuery,
  useGetProductCategoriesQuery,
} = inventoryEndpoints;
