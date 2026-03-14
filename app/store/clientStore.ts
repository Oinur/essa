import { store } from "./store";
let isSubscribed : boolean = false;

export function initClientStore(){
    if (typeof window === 'undefined') return

  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null')

  const products = JSON.parse(localStorage.getItem('cart') || '[]')
  const totalValue = JSON.parse(localStorage.getItem('cartValue') || '0')
  

  store.subscribe(() => {
    const { users, currentUser } = store.getState().sign
    const {products, totalValue} = store.getState().shoppingCart

    localStorage.setItem('users', JSON.stringify(users))
    localStorage.setItem('currentUser', JSON.stringify(currentUser))

    localStorage.setItem('cart', JSON.stringify(products))
    localStorage.setItem('cartValue', JSON.stringify(totalValue))
  })
}