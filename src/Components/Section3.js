import React from 'react'
import ipad from "./resources/promo_logo_ipadair__frwnnsqveeye_medium_2x.png"

function Section3() {
  return (
    <section className="ipad">
        <div className="ipad-air">
                <img src={ipad} alt="" />
        </div>
        <div>
            <p className="desc">Now supercharged by the M3 chip.</p>
        </div>
            <div className="btns">
                <button className="learn">Learn more</button>
                <button className="buy">Buy</button>
            </div>
    </section>
  )
}

export default Section3;