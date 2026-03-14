'use client'

import SortControls from "../components/SortControls"
import Link from "next/link"
import '../styles/catalog.css'
import { useState } from "react"
import ModalShoppingCart from "../components/ModalShoppingCart"
import { useDispatch } from "react-redux"
import { addToCart, Product } from "../store/shoppingCart/shoppingCart-slice"

export default function CatalogUI({products}: {products : any[] }){
    const dispatch = useDispatch()
    let [view, setView] = useState<'grid' | 'row'>('grid')
    let [isPressed, setIsPressed] = useState({
        grid: true,
        row: false
    })

    function add(product: Product){
        let {id, img, title, price} = product
        dispatch(addToCart({id,img,title,price}))
    }

    return (
        <div className="catalog-container">
            <nav className="catalog-sort-block">
                <div className="view-btn-block">
                    <button className={`viewGridBtn ${isPressed.grid ? 'selected' : ''}`} onClick={() => {setView('grid'), setIsPressed({grid:true, row:false})}}>|||</button>
                    <button className={`viewRowBtn ${isPressed.row ? 'selected' : ''}`} onClick={() => {setView('row'), setIsPressed({grid:false, row:true})}}>≡</button>
                </div>
                <SortControls />
            </nav>
            <div className={`catalog-block ${view}`}>
                
                {products && products.map((item : any) => 
                    <div className={`catalog-product ${view}`} key={item.id}>
                        <div className='product-rating-container'><div className='product-rating'>{item.rating}</div></div>
                        <Link href={`/product/${item.id}`} style={{width:'auto', display:'flex', justifyContent:'center'}}>
                            <img src={item.images[0]} className={`catalog-img ${view}`}></img>
                        </Link>
                        <div className='product-name'>{item.title}<br></br>{item.brand && 'brand: '+ item.brand}</div>
                        <div className='price-container'>
                            <div className='price-block'>{item.price} $</div>
                            <button className='buyProduct-btn' onClick={() => {add({id: item.id, img: item.images[0],title: item.title, price: item.price, quantity: 1})}}>Купить</button>
                        </div>
                    </div>
                )}
            </div>
            <ModalShoppingCart/>
        </div>

        
    )
    
}