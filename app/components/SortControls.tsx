'use client'

import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"


export default function SortControls(){
    let [isClicked, setIsClicked] = useState({
        ratingBtn : false,
        priceBtn : false
    })
    let router = useRouter()
    let params = useSearchParams()


    function setSort(sort: string){
        let p = new URLSearchParams(params)
        p.set('sort', sort)
        router.push(`?${p.toString()}`)
    }


    return (
        <div className="sortCtrl-container">
            <button className={`sortCtrlBtn ${isClicked.ratingBtn && 'clicked'}`} onClick={() => {setSort('rating_desc'), setIsClicked(prev => ({priceBtn: false, ratingBtn: !prev.ratingBtn})) }}>По рейтингу</button>
            <button className={`sortCtrlBtn ${isClicked.priceBtn && 'clicked'}`} onClick={() => {setSort('price_asc'), setIsClicked(prev => ({ratingBtn: false, priceBtn: !prev.priceBtn})) }}>По цене</button>
        </div>

    )
}