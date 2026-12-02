import React from 'react'
import {Link} from 'react-router-dom'
//this is for the reloading page not to load just to change route immediately without loading
import applelogo from "./resources/download.png";
function Header() {
  return (
    <header className="header-wrapper">
        <div className="internal-wrapper">
            <div className="link-wrapper">
                <nav>
                    <ul>
                        <li className="home"><Link to="/"><img src={applelogo} alt="Apple logo" /></Link></li>
                        <li className="stori"><Link to="/store/">Store</Link></li>
                        <li><Link to="/mac/">Mac</Link></li>
                        <li><Link to="/ipad/">iPad</Link></li>
                        <li><Link to="/iphone/">iphone</Link></li>
                        <li><Link to="/watch/">Watch</Link></li>
                        <li><Link to="#">Vision</Link></li>
                        <li><Link to="#">Airpods</Link></li>
                        <li><Link to="#">TV and Home</Link></li>
                        <li><Link to="#">Entertainment</Link></li>
                        <li><Link to="#">Accessories</Link></li>
                        <li><Link to="#">Support</Link></li>
                        <li className="search"><Link to="/"><i className="fa-solid fa-magnifying-glass"></i></Link></li>
                        <li className="cart"><Link to="/"><i className="fa-solid fa-bag-shopping"></i></Link> </li>
                    </ul>
                </nav>
            </div>
        </div>
    </header>
  )
}

export default Header;