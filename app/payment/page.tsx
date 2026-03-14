'use client'
import { useDispatch, useSelector } from 'react-redux'
import '../styles/payment.css'
import { initCartFromStorage } from '../store/shoppingCart/shoppingCart-slice'
import { RootState } from '../store/store'
import { useEffect, useState } from 'react'
import masterCard from '../images/Mastercard-logo.svg'
import otherBank from '../images/bank-card.png'
import success from '../images/success.png'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
export default function Payment(){
    const router = useRouter()
    const totalValue = useSelector((state:RootState) => state.shoppingCart.totalValue)
    const [payment, setPayment] = useState('')
    const [isModal, setIsModal] = useState<boolean>(false)

    const dispatch = useDispatch()



    useEffect(() => {
        const products = JSON.parse(localStorage.getItem('cart') || '[]')
        const totalValue = JSON.parse(localStorage.getItem('cartValue') || '0')
        dispatch(initCartFromStorage({products, totalValue}))
    },[])

    function purchase(){
        localStorage.removeItem('cart')
        localStorage.removeItem('cartValue')
        setIsModal(true)
    }

    function purchaseFinal(){
        router.push('/catalog')
    }


    return (
        <div className='payment-container'>

            <div className={`modalWindowWrapper ${isModal ? 'visible' : ''}`} onClick={(e) => {e.stopPropagation()}}>
                <div className={`modalWindow-block`}>
                    <h2 style={{fontFamily:'Comfortaa'}}>Платеж выполнен</h2>
                    <Image src={success} alt='success' style={{height:'150px', width:'150px'}}/>
                    <button className='modalWindow-btn' onClick={purchaseFinal}>Выход</button>
                </div>
            </div>
            <div className="payment-block">
                <div className='payment-info'>
                    <h1 style={{fontFamily:'Comfortaa'}}>Сумма оплаты</h1>
                    <p style={{fontFamily:'Comfortaa', fontWeight:'700', fontSize:'24px'}}>${totalValue.toFixed(2)} $</p>
                </div>
                <hr className='divider'></hr>

                <div className='payment-methods-block'>
                <p style={{fontFamily:'Comfortaa', fontWeight:'700'}}>Выберите способ оплаты: </p>
                <div className='payment-options'>
                    <input type='radio'
                    id="masterCard"
                    name='payment'
                    value={'masterCard'}
                    hidden
                    onChange={(e) => setPayment(e.target.value)}
                    />
                    <label htmlFor='masterCard' className='payment-method'>
                        
                        <p>MasterCard</p>
                    </label>

                    <input type='radio'
                    id="otherBank" 
                    name='payment' 
                    value={'otherCard'}
                    hidden
                    onChange={(e) => setPayment(e.target.value)}
                    />
                    <label htmlFor='otherBank' className='payment-method'>
                        
                        <p>Other Bank</p>
                    </label>

                    <input type='radio'
                    id="balance" 
                    name='payment' 
                    value={'balance'}
                    hidden
                    onChange={(e) => setPayment(e.target.value)}
                    />
                    <label htmlFor='balance' className='payment-method' style={{justifyContent:'center'}}>
                        <p>Баланс</p>
                    </label>
                </div>
                <button className={`payment-btn ${payment ? 'active' : ''}`}
                onClick={purchase}
                >
                    Оплатить
                </button>
            </div>
            </div>
        </div>
    )
}