import { Product } from '@/entities/Products'
import cls from './ProductList.module.css'
import { Loader } from '@/shared/ui/Loader/Loader.tsx'

import { useGetProducts } from '@/features/SearchProducts'

export const ProductList = () => {
    const { data, isLoading, isSuccess, isError } = useGetProducts()

    if (isLoading) return <Loader />
    if (isError) return <>Error!</>
    if (isSuccess) {
        return (
            <div className={cls.productList}>
                {data?.map((product) => {
                    return <Product key={product.id} product={product} />
                })}
            </div>
        )
    }
}
