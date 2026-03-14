'use client'

import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { RootState } from "../store/store"
import Link from "next/link"

type Props = {
    onOpenModal : () => void
    currentUser : {login : string} | null
}


export default function AuthBlock({onOpenModal, currentUser} : Props){
    const [mount, setMount] = useState<boolean>(false)

    useEffect(() => {
        setMount(true)
    },[])

    

    if (!mount) {
        return (
            <li className="menu-links-item"><Link href={''}>Войти</Link></li>
        )
    }


    return currentUser
    ? <li className="menu-links-item" ><Link href={'/profile'}>Профиль</Link></li>
    : <li className="menu-links-item" onClick={onOpenModal}><Link href={''}>Войти</Link></li>
        

}