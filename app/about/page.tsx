import '../styles/about.css'
import aboutImg from '../images/about.png'
import Image from 'next/image'
export default function About(){

    return(
        <div className='about-container'>
            <h2 className='about-h2'>О нас</h2>
            <Image src={aboutImg} alt='aboutUs' className='aboutUsImg'/>
            <p className='about-text'>
                &nbsp;&nbsp;&nbsp;ESSA — это интернет-магазин, созданный с идеей сделать качественные товары доступными для каждого. Мы стремимся объединить удобство онлайн-покупок, широкий ассортимент и высокий уровень сервиса, чтобы каждый клиент мог найти именно то, что ему нужно.
                Наша команда внимательно отбирает товары, ориентируясь на качество, актуальные тенденции и потребности покупателей. Мы работаем только с проверенными поставщиками и постоянно расширяем ассортимент, чтобы предложить лучшие решения для наших клиентов.
                Для нас важно не просто продавать товары, а создавать комфортный и надежный опыт покупок. Поэтому мы уделяем особое внимание удобству сайта, скорости обработки заказов и поддержке клиентов на каждом этапе покупки.
            </p>
            <h2 className='about-h2'>Почему выбирают ESSA</h2>
                <ul className='about-companyQuality-container'>
                    <li className='about-companyQuality-block'>Качественные и проверенные товары</li>
                    <li className='about-companyQuality-block'>Удобный и быстрый онлайн-заказ</li>
                    <li className='about-companyQuality-block'>Постоянное обновление ассортимента</li>
                    <li className='about-companyQuality-block'>Забота о каждом клиенте</li>
                </ul>
            <p className='about-text' style={{textAlign:'center'}}>
                Мы ценим доверие наших покупателей и постоянно работаем над тем, чтобы сделать ESSA еще лучше.
                Спасибо, что выбираете ESSA.
            </p>
        </div>
        
        
    )
}