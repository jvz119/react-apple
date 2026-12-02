import React from 'react'
import trade from "./resources/promo_logo_iphone_tradein__7y3gtai5az66_small_2x.png"
import logo from "./resources/logo__dcojfwkzna2q_small_2x.png"

function Section6() {
  return (
    <section className="whole">
        <div className="trade">
            <div className="trade-in">
                <img src={trade} alt="" />
            </div>
            <p className="descpm">Get up to $180-$670 <br /> in credit when you trade in <br /> iPhone 13 or higher.<sup>2</sup> </p>
            <div className="butns">
                <button className="get">Get your estimate</button>
            </div>
        </div>
        <div className="card">
            <div className="ap-card">
                <img src={logo} alt="" />
            </div>
            <p className="descpm"> Get upto 3% Daily Cash back <br />with every purchase.</p>
            <div className="butns">
                <button className="learn">Learn more</button>
                <button className="app">Apply now </button>
            </div>

        </div>
    </section>
  )
}

export default Section6;