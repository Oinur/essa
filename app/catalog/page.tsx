
import CatalogUI from './CatalogUI'

async function getData() {
    let response = await fetch('https://dummyjson.com/products?limit=0', {cache: 'no-store'})
    let result = await response.json()
    return result
}

export default async function Catalog({ searchParams }: {searchParams: Promise<{sort?: string}> }){
    let params = await searchParams
    let data = await getData()
    let products = [...data.products]

    if ( params.sort === 'rating_desc'){
        products.sort((a, b) => b.rating - a.rating)
    }
    if ( params.sort === 'price_asc'){
        products.sort((a, b) => a.price - b.price)
    }

    return <CatalogUI products={products}/>
    
}