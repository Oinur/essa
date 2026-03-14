'use client'
import Link from 'next/link'
import '../styles/profile.css'
import { useDispatch } from 'react-redux'
import { clearCurrentUser } from '../store/user/user-slice'


export default function Profile(){
    const dispatch = useDispatch()

    function logOut(){
        dispatch(clearCurrentUser())
    }


    return (
        <div className="profile-container">
            <div className="profile-block">
                <h2>Profile block</h2>
                <button className='profile-logOut-btn'><Link href={'/'} onClick={logOut} className='logOut-link'>Выйти</Link></button>
            </div>
        </div>
    )
}