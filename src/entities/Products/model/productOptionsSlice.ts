import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface ProductOptionsState {
    searchValue: string
}

const initialState: ProductOptionsState = {
    searchValue: '',
}

const productOptionsSlice = createSlice({
    name: 'productsOptions',
    initialState,
    reducers: {
        setSearchValue(state, action: PayloadAction<string>) {
            state.searchValue = action.payload
        },
    },
})
export const { setSearchValue } = productOptionsSlice.actions
export const productOptionsReducer = productOptionsSlice.reducer
