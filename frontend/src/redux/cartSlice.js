import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: [],
        totalAmount: 0,
    },
    reducers: {
        addItemToCart(state, { payload: product }) {
            const existingItem = state.items.find(item => item.id === product.id)
            if (existingItem) {
                existingItem.quantity += 1
            } else {
                state.items.push({ ...product, quantity: 1 })
            }
            state.totalAmount += Number(product.price)
        },
        decrementItemQuantity(state, { payload: id }) {
            const existingItem = state.items.find(item => item.id === id)
            if (!existingItem) return

            state.totalAmount -= Number(existingItem.price)
            if (existingItem.quantity === 1) {
                state.items = state.items.filter(item => item.id !== id)
            } else {
                existingItem.quantity -= 1
            }
            state.totalAmount = Math.max(0, state.totalAmount)
        },
        removeItemFromCart(state, { payload: id }) {
            const existingItem = state.items.find(item => item.id === id)
            if (!existingItem) return

            state.totalAmount -= Number(existingItem.price) * existingItem.quantity
            state.items = state.items.filter(item => item.id !== id)
            state.totalAmount = Math.max(0, state.totalAmount)
        },
        clearCart(state) {
            state.items = []
            state.totalAmount = 0
        },
    },
})

export const {
    addItemToCart,
    decrementItemQuantity,
    removeItemFromCart,
    clearCart,
} = cartSlice.actions

export default cartSlice.reducer