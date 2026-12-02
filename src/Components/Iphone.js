import React,{useState, useEffect} from 'react'
import { Link } from 'react-router-dom';

function Iphone() {
    let [iphone, setIphone]=useState([]);

    useEffect(()=>{
        // fetch(`https://www.googleapis.com/youtube/v3/search?key=${process.env.REACT_APP_API_KEY}&channelId=${process.env.REACT_APP_CHANNEL_ID}&part=snippet&order=date&maxResults=9&type=video`)
        fetch("http://localhost:9090/giver")
        .then((response)=> response.json())
        .then((data) =>{
            return setIphone(data.products)
        })
        .catch(()=> console.log("Error: unable to fetch!"));
    }, []);
    //we arent insertung dependencies cuz w edont want our action to be dependent on an event

 
    console.log(iphone);
    let order = 1;
  return (
    <div>
    <section className='internal-page-wrapper'>
        <div className='container'>
                <div className='row justify-content-center text-center'>
                    <div className='col-12 mt-5'>
                        <div className='title-wrapper'>
                            <h1>Iphones</h1>
                            <br/>
                        </div>
                        <div className='breif-description'>
                            The best for brightest
                    </div>
                    </div>
                    </div>
                    {iphone?.map((product)=>{
                        let id = product.product_id;
                        let title = product.productName;
                        let img = product.product_img;
                        let breif = product.product_breif_description;
                        let starting_price = product.starting_price;
                        let price_range = product.price_range;

                        // let vidLink = `https://www.youtube.com/watch?v=${vidId}`
                        let productPage = "/iphone/"+id;
                        let order1 = 1;
                        let order2 = 2;
                        if (order !==1){
                            order1 = 2;
                            order2 = 1;
                            order--;
                        }else{
                            order++;
                        }
                        let productDiv = (
                         <div 
                         key={id} 
                         className='col-sm-12 col-md-6 col-lg-4'>
                         <div className={`col-sm-12 col-md-6 my-auto order-${order1}`}>
                                <div className='product-title'>{title}</div>
                                <div className='product-brief'>{breif}</div>
                                <div>
                                    {`starting at ${starting_price}`}
                                </div>
                                <div>{price_range}</div>
                                
                                <div className='monthly-price'>{price_range}</div>
                                <div className='links-wrapper'>
                                    <ul>
                                        <li>
                                            <Link to={productPage}>learn more</Link>
                                        </li>
                                    </ul>
                                    </div>
                                    </div>

                                <div className={`col-sm-12 col-md-6 order-${order2}`}>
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

export default Iphone;