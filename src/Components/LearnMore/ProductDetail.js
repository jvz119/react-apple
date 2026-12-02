// filtering by id 
import React,{useState, useEffect} from 'react'
import { Link } from 'react-router-dom';
import {useParams} from "react-router-dom"
import Four04 from '../Four04';

function ProductDetail(props) {
    let [products, setProducts]=useState([]);
    // console.log(useParams());
    const {productId}= useParams();

    useEffect(()=>{
        // fetch(`https://www.googleapis.com/youtube/v3/search?key=${process.env.REACT_APP_API_KEY}&channelId=${process.env.REACT_APP_CHANNEL_ID}&part=snippet&order=date&maxResults=9&type=video`)
        fetch("http://localhost:9090/giver")
        .then((response)=> response.json())
        .then((products) =>{
            const productList = products.products;
            const singleProduct = productList.filter(
                (product)=> product.product_url === productId
            );
            setProducts(singleProduct);
        })
        .catch(()=> console.log("Error: unable to fetch!"));
    }, [productId]);
    //we arent insertung dependencies cuz w edont want our action to be dependent on an event

 if (products.length){
  return (
    <div>
    <section className='internal-page-wrapper'>
        <div className='container'>
                    {products?.map((product)=>{
                        let id = product.product_id;
                        let title = product.productName;
                        let img = product.product_img;
                        let breif = product.product_breif_description;
                        let starting_price = product.starting_price;
                        let price_range = product.price_range;
                        let details = product.product_description;
                       
                        let productDiv = (
                         <div 
                         key={id} 
                         className='col-sm-12 col-md-6 col-lg-4'>
                         <div className={`col-sm-12 col-md-6 my-auto`}>
                                <div className='product-title'>{title}</div>
                                <div className='product-brief'>{breif}</div>
                                <div>
                                    {`starting at ${starting_price}`}
                                </div>
                                <div>{price_range}</div>
                                <div>{details}</div>
                                
                                
                                    </div>

                                <div className={`col-sm-12 col-md-6`}>
                                    <div className='product-image'>
                                        <img src = {img} alt="product"/>
                                    </div>
                                </div>
                                </div>
                        ); 
                        return productDiv;
                        })};
                        
                </div>
    </section>
    </div>
  );

}
else{
    return <Four04/>;
}
}
export default ProductDetail;