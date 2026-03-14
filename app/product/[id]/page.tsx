import '../../styles/productPage.css'
import star from '../../images/rating-star.png'
import userAvatar from '../../images/user-avatar.png'
import Image from 'next/image'
type PageProps = {
    params: {
        id: string,
    }
}



async function findProductById(id: string) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, { cache: 'no-store' });
  if (!res.ok) return null;
  const data = await res.json();
  return data;
}

export default async function Product({params} : PageProps){
    const { id } = await params;
    console.log(typeof(id))
    let product = await findProductById(id);
    console.log(product)

    return (
        <div className='prodPage-block'>
            <div className='prodPage-mainInfo-block'>
                <div className='prodPage-mainInfo-left'>
                    <img className='prodPage-productImg' src={`${product.images[0]}`}></img>
                    <div className='product-price-block'>
                        <div className='product-price'> <p className='product-currentPrice'>{product.price}$</p> {product.discountPercentage && 
                            <p className='product-withoutDiscount-price'>{(product.price + (product.price / 100) * product.discountPercentage).toFixed(2)}$</p>}
                        </div>
                        <button className='product-buy-btn'>Купить</button>
                    </div>
                </div>

                <div className='prodPage-productInfo-block'>
                    <span className='product-title-block'> <h2>{product.title}</h2> </span> 
                    <span className='product-rating-block'>
                        <Image className='rating-img' src={star} alt='rating'></Image>
                        <p style={{fontWeight:'400',fontSize:'20px'}}>{product.rating} | reviews: {product.reviews.length}</p>
                    </span>
                    {product.brand && <span className='product-brand-block'> <p>Brand: {product.brand}</p> </span>}
                    <div className='product-description-block'> <p>{product.description}</p> </div>
                    <hr></hr>

                    <div className='product-specification-block'>
                        <div className='product-specification-dimensions'>
                            <p style={{fontWeight:'700'}}>Dimensions:</p>
                            <p style={{color:'black',fontSize:'20px'}}>
                                width: {product.dimensions.width} <br></br>
                                height: {product.dimensions.height} <br></br>
                                depth: {product.dimensions.depth}
                            </p> 
                        </div>
                        <div>
                            <p style={{fontWeight:'700'}}><strong>Return policy:</strong></p>
                            <p style={{color:'black',fontSize:'20px'}}>{product.returnPolicy}</p>
                        </div>
                        <div>
                            <p style={{fontWeight:'700'}}><strong>Warranty information:</strong></p>
                            <p style={{color:'black',fontSize:'20px'}}>{product.warrantyInformation}</p>
                        </div>
                    </div>
                </div>

            </div>

            <div className='reviews-block'>
                {product.reviews.map((review : any) => {
                    return (
                        <div className='review-block' key={review.reviewerName}>
                            <div className='review-user-block'>
                                <Image className='review-user-avatar-img' src={userAvatar} alt='avatar'/>
                                <p>{review.reviewerName}</p>
                            </div>
                            
                            <div className='review-rating-block'>
                                <Image className='review-star-img' src={star} alt='rating'/>
                                <p style={{fontWeight:'400',fontSize:'20px'}}>{review.rating}</p>
                            </div>
                            <hr/>
                            <div className='review-comment-block'>
                                <p style={{textAlign:'center'}}>{review.comment}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>         
    )
}