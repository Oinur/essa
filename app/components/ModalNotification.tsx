'use client'
import { useEffect, useState } from 'react'
import '../styles/notification.css'

export default function ModalNotification(){
    const [isShowed, setIsShowed] = useState<Boolean>(false)


    useEffect(() => {
        setIsShowed(true)

        setTimeout(() => {setIsShowed(false)}, 5000)
    },[])

    return (
        <div className={`notification-block ${!isShowed ? 'hide' : 'animate'}`}>
            <p className="notification-text">
                Необходимо войти в аккаунт!
            </p>
        </div>
    )
}