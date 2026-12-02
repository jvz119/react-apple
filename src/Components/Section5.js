import React from 'react'
import applew from "./resources/promo_logo_apple_watch_ultra3__dehvqgn07cgi_large_2x.png"

function Section5() {
  return (
    <section className="whole">
        <div className="watch-ultra">
            <div className="ultra">
                <img src={applew} alt="" />
            </div>
            <p className="descpm"> Personal beast</p>
            <div className="butns">
                <button className="learn">Learn more</button>
                <button className="buymac">Buy</button>
            </div>
        </div>
        <div className="airpods">
                <h1 className="pro-3">AirPods Pro 3</h1>
                <p className="descpm">The world's best in-ear <br /> Active Noise Cancellation</p>
            <div className="butns">
                <button className="learn">Learn more</button>
                <button className="buy">Buy</button>
            </div>
        </div>
    </section>
  )
}

export default Section5;