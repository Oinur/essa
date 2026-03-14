'use client'
import '../shared/loader.css'

export default function Loader(){

    return (
        <div className='loading-block'>
            <div className={`dot first animate`}></div>
            <div className={`dot second animate`}></div>
            <div className={`dot third animate`}></div>
        </div>
    )
}