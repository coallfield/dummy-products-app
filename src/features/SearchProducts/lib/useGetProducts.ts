import { useSelector } from 'react-redux'
import type { RootState } from '@/app/store.ts'
import {
    useGetAllProducts,
    useGetProductsBySearchQuery,
} from '@/entities/Products/api/productsApi.ts'

export const useGetProducts = () => {
    const { searchValue } = useSelector(
        (state: RootState) => state.productOptions,
    )
    const { data, isLoading, isSuccess, isError } = searchValue
        ? useGetProductsBySearchQuery(searchValue)
        : useGetAllProducts()

    return {
        data,
        isSuccess,
        isLoading,
        isError,
    }
}
