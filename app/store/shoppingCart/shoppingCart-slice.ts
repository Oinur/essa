import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Product = {
    id : number,
    img : string,
    title : string,
    price : number,
    quantity : number
}
export type ShoppingCart = {
    products : Product[],
    totalValue : number,
}

function loadShoppingCart(){
    if (typeof window === 'undefined') return []
    const shoppingCart = JSON.parse(localStorage.getItem('cart') || '[]')
    return shoppingCart
}
function loadCartValue(){
    if (typeof window === 'undefined') return 0
    const value = JSON.parse(localStorage.getItem('cartValue') || '0')
    return value
}
const initialState : ShoppingCart = {
    products : [],
    totalValue : 0,
}
const shoppingCartSlice = createSlice({
    name: 'shoppingCart',
    initialState,
    reducers: {
        initCartFromStorage(state, action:PayloadAction<{products: Product[]; totalValue: number}>) {
            const {products, totalValue} = action.payload
            state.products = products
            state.totalValue = totalValue
        },
        addToCart(state, action: PayloadAction<Omit<Product, 'quantity'>>) {
            const { id, price } = action.payload

            const existingProduct = state.products.find(p => p.id === id)

            if (existingProduct) {
                existingProduct.quantity += 1
            } else {
                state.products.push({ ...action.payload, quantity: 1 })
            }
            localStorage.setItem('cart', JSON.stringify(state.products))
            state.totalValue += price
            localStorage.setItem('cartValue', JSON.stringify(state.totalValue))
        },
        deleteItem(state = initialState, action:PayloadAction<Pick <Product, 'id'>>){
            const id = action.payload.id
            const existingProduct = state.products.find(p => p.id === id)

            if (existingProduct) {
                state.products = state.products.filter(p => p.id !== id)
                state.totalValue = state.totalValue - (existingProduct.price * existingProduct.quantity)
                
            if (state.totalValue < 0) {
                state.totalValue = 0
            }
            }
        },
        purchase(state = initialState){
            state.products = [];
            state.totalValue = 0;
        }
}})


export const {addToCart,initCartFromStorage,deleteItem,purchase} = shoppingCartSlice.actions
export default shoppingCartSlice.reducer