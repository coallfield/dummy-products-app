import cls from './Product.module.css'
import type { Product as IProduct } from '../model/types.ts'

interface Props {
    product: Pick<IProduct, 'title' | 'images' | 'thumbnail' | 'price'>
}

export const Product = (props: Props) => {
    const { product } = props
    return (
        <div className={cls.card}>
            <div className={cls.cardContent}>
                <img
                    className={cls.img}
                    alt={product.title}
                    src={product.thumbnail}
                />
                <div className={cls.cardDetails}>
                    <p className={cls.textTitle}>{product.title}</p>
                    <p className={cls.textBody}>{product.price}$</p>
                </div>
            </div>
        </div>
    )
}
