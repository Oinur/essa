'use client'
import { deleteItem, initCartFromStorage, Product } from "../store/shoppingCart/shoppingCart-slice";
import '../styles/shoppingCartUI.css'
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { useEffect, useState } from "react";
import ModalNotification from "../components/ModalNotification";
import { useRouter } from "next/navigation";
export default function ShoppingCartUI(){
    const router = useRouter()
    const dispatch = useDispatch()
    const user = useSelector((state:RootState) => state.sign.currentUser)
    const shoppingCart = useSelector((state:RootState) => state.shoppingCart.products)
    const shoppingCartValue = useSelector((state:RootState) => state.shoppingCart.totalValue)
    const [notifications, setNotifications] = useState({
        show: false,
    })

    useEffect(() => {
        const products = JSON.parse(localStorage.getItem('cart') || '[]')
        const totalValue = JSON.parse(localStorage.getItem('cartValue') || '0')

        dispatch(initCartFromStorage({products, totalValue}))
    },[])

    function handleDeleteItem(id: number){
        dispatch(deleteItem({id}))
    }

    function checkIsLogged(){
        if (!user){
            setNotifications({
                show: true
            })
            setTimeout(() => {
                setNotifications({
                    show:false
                })
            }, 5200)
        }
        else {
            router.push('/payment')
        }
        
    }


    return(
        <div className="shoppingCartPage-wrapper">
            {notifications.show && 
                <ModalNotification/>
            }
            <div className="shoppingCart-products">
                {shoppingCart.map((product : Product) => {
                    return (
                        <div key={product.id} className="shoppingCart-product-block">
                            <img className="shoppingCart-productImg" src={product.img}/>
                            <div className="shoppingCart-product-info-left">
                                <p style={{textOverflow:'ellipsis', overflow:'hidden'}}>{product.title}</p>
                                <p>{product.price}$/шт</p>
                                <p>{product.quantity} шт</p>
                            </div>

                            <div className="shoppingCart-product-info-right">
                                <button className="shoppingCart-product-deleteBtn" onClick={() => {handleDeleteItem(product.id)}}>X</button>
                                <p style={{fontWeight:'700'}}>{(product.price * product.quantity).toFixed(2)}$</p>
                            </div>
                            
                        </div>
                    )
                    
                } )}
            </div>

            <div className="shoppingCart-payment-block">
                <h2 style={{fontFamily:'Comfortaa', fontWeight:'700'}}>Total</h2>
                <div className="shoppingCart-payment-products">
                    { shoppingCart.map((product : Product) => {

                        return (
                            <div className="shoppingCart-payment-product" key={product.id}>
                                <p style={{marginInline:'10px'}}>{product.title} x{product.quantity}</p>
                                <p style={{marginInline:'10px'}}>{(product.price * product.quantity).toFixed(2)}$</p>
                            </div>
                            
                        )
                    })}
                </div>
                <p style={{fontSize:'20px', fontWeight:'700',fontFamily:'Comfortaa', letterSpacing:'1px'}}>Итог: {shoppingCartValue.toFixed(2)}$</p>
                <button className={`shoppingCart-payment-btn ${shoppingCartValue > 0 ? '' : 'disabled'}`} 
                disabled={+shoppingCartValue.toFixed(2) <= 0}
                onClick={checkIsLogged}
                >
                    Оплатить
                </button>
            </div>

        </div>
    )
}