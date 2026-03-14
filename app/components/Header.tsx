'use client'
import Link from "next/link"
import '../styles/header.css'
import { RootState } from "../store/store"
import { ReactEventHandler, useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addCurrentUser, addUser ,User } from "../store/user/user-slice"
import AuthBlock from "./AuthBlock"

export default function Header(){
    const dispatch = useDispatch()
    const users = useSelector((state: RootState) => state.sign.users);
    const currentUser = useSelector((state: RootState) => state.sign.currentUser)
    const [isModal, setIsModal] = useState<boolean>(false)
    const [signType, setSignType] = useState<'signIn' | 'signUp'>('signIn')
    const [loginForm, setLoginForm] = useState({
        login: '',
        password: '',
    })
    const [signUpForm, setSignUpForm] = useState({
        input: {
            login: '',
            password: '',
            repeatPassword: '',
        },
        error: {
            loginError: false,
            repeatPassword: false,
        }
    })
    const [isBurgerMenuOn, setIsBurgerMenuOn] = useState<boolean>(false)

    


    function handleLogin(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const foundUser = users.find(
        (u) =>
            u.login === loginForm.login &&
            u.password === loginForm.password
        );

        if (!foundUser) {
        alert("Неверный логин или пароль");
        return;
        }

        dispatch(addCurrentUser(foundUser));
        setIsModal(false);
  }

    function handleSignUp(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const { login, password, repeatPassword } = signUpForm.input;

        if (password !== repeatPassword) {
        setSignUpForm((prev) => ({
            ...prev,
            error: { ...prev.error, repeatPassword: true },
        }));
        return;
        }

        const userExists = users.some((u) => u.login === login);

        if (userExists) {
        setSignUpForm((prev) => ({
            ...prev,
            error: { ...prev.error, loginError: true },
        }));
        return;
        }

        const newUser = { login, password };
        console.log(newUser)
        dispatch(addUser(newUser));
        dispatch(addCurrentUser(newUser));

        setIsModal(false);
    }

     function burgerMenuHandler() {
        setIsBurgerMenuOn(prev => !prev)
     }




    return (
        <header>
            <div className={`modal-login-wrapper ${isModal ? '' : 'hidden' }`} onClick={() => {setIsModal(false)}}>
                <div className={`modal-login-block ${isModal ? '' : 'hidden' }`} onClick={(e) => {e.stopPropagation()}}>
                    <h2 style={{fontFamily:'Comfortaa'}}>{signType === 'signIn' ? 'Вход' : 'Регистрация'}</h2>

                 {signType === 'signIn' &&
                    <>  
                        <form className="login-form" onSubmit={(e) => {handleLogin(e)}}>
                            <label htmlFor="login">
                                <input id="login"
                                    type="text"
                                    placeholder="Введите логин"
                                    className="login-input"
                                    onChange={(e) => {setLoginForm({...loginForm, login: e.target.value})}}
                                />      
                            </label>

                            <label htmlFor="password">
                                <input id="password"
                                    type="password"
                                    placeholder="Введите пароль"
                                    className="login-input"
                                    onChange={(e) => {setLoginForm({...loginForm, password: e.target.value})}}
                                />
                            </label>

                            <button className="login-submit-btn" type="submit">Войти</button>
                        </form>

                        <a style={{fontSize:'16px', cursor:'pointer'}} onClick={() => {setSignType('signUp')}}>создать учетную запись</a>
                    </> }
                    

                {signType === 'signUp' && 
                <>
                    <form className="login-form" onSubmit={(e) => {handleSignUp(e)}}>
                            <label htmlFor="login">
                                <input id="login"
                                    type="text"
                                    placeholder="Введите логин"
                                    className="login-input"
                                    onChange={(e) => {setSignUpForm(prev => ({...prev, input : {
                                        ...prev.input,
                                        login: e.target.value
                                    }}))}}
                                />      
                            </label>

                            <label htmlFor="password">
                                <input id="password"
                                    type="password"
                                    placeholder="Введите пароль"
                                    className="login-input"
                                    onChange={(e) => {setSignUpForm(prev => ({
                                        ...prev,
                                        input: {
                                            ...prev.input,
                                            password: e.target.value
                                        }
                                    }))}}
                                />
                            </label>

                            <label htmlFor="Repeatpassword">
                                <input id="Repeatpassword"
                                    type="password"
                                    placeholder="Повторите пароль"
                                    className="login-input"
                                    onChange={(e) => {setSignUpForm(prev => ({
                                        ...prev,
                                        input : {
                                            ...prev.input,
                                            repeatPassword: e.target.value
                                        }
                                    }))}}
                                />
                            </label>

                            <button className="login-submit-btn" type="submit">Зарегистрироваться</button>
                        </form>

                        <a style={{fontSize:'16px', cursor:'pointer'}} onClick={() => {setSignType('signIn')}}>уже есть учетная запись?</a>
                </>}
                    
                </div>
            </div>

            <div className="header-container">
                <div className="logo-container">
                    <h2 style={{fontWeight:'200'}}>ESSA</h2>
                </div>
                <span className={`burger-menu-btn ${isBurgerMenuOn ? 'pressed' : ''}`} onClick={burgerMenuHandler}></span>
                <nav className={`${isBurgerMenuOn ? 'active' : ''}`}>
                    <ul className="menu-links">
                        <li className="menu-links-item" onClick={() => {setIsBurgerMenuOn(false)}}><Link href={'/'}>Главная</Link></li>
                        <li className="menu-links-item" onClick={() => {setIsBurgerMenuOn(false)}}><Link href={'/about'}>О нас</Link></li>
                        <li className="menu-links-item" onClick={() => {setIsBurgerMenuOn(false)}}><Link href={'/catalog'}>Каталог</Link></li>
                        <AuthBlock
                            currentUser={currentUser}
                            onOpenModal={() => {
                                setSignType('signIn')
                                setIsModal(true)
                            }}
                        />
                        
                    </ul>
                </nav> 
            </div>
            
                
        </header>
        
    )
}