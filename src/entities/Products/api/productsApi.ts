import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Product, ResponseProductApiModel } from '../model/types'
import { BASE_URL } from '@/shared/lib/global.ts'

export const productsApi = createApi({
    reducerPath: 'productsApi',
    baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
    endpoints: (builder) => ({
        getAllProducts: builder.query<Product[], void>({
            query: () => '/products',
            transformResponse: (data: ResponseProductApiModel) => data.products,
        }),
        getProductsBySearchQuery: builder.query<Product[], string>({
            query: (query) => `/products/search?q=${query}`,
            transformResponse: (data: ResponseProductApiModel) => data.products,
        }),
    }),
})

export const {
    useGetAllProductsQuery: useGetAllProducts,
    useGetProductsBySearchQueryQuery: useGetProductsBySearchQuery,
} = productsApi
