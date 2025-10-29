import { AppInput } from '@/shared/ui/Input/AppInput.tsx'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchValue } from '@/entities/Products/model/productOptionsSlice.ts'
import type { RootState } from '@/app/store.ts'

export const SearchProducts = () => {
    const value = useSelector(
        (state: RootState) => state.productOptions.searchValue,
    )
    const dispatch = useDispatch()
    return (
        <>
            <AppInput
                value={value}
                onChange={(value) => dispatch(setSearchValue(value))}
            />
        </>
    )
}
