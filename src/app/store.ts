import { configureStore } from '@reduxjs/toolkit'
import { productsApi } from '@/entities/Products'
import { productOptionsReducer } from '@/entities/Products/model/productOptionsSlice'

export const store = configureStore({
    reducer: {
        productOptions: productOptionsReducer,
        [productsApi.reducerPath]: productsApi.reducer,
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(productsApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
