import React from 'react'
import fitness from "./resources/promo_logo_fitness__ghrl68mizmqi_large.png"

function Section4() {
  return (
    <section className="fitandmac">
        <div className="whole">
            <div className="fitness">
                <div className="fit"> 
                    <img src={fitness} alt="" />
                </div>
                <p className="descpm">Start the year strong with guided <br />workouts and meditations.</p>
                <a href="#" className="linktext">Get up to 3 months on us.<sup>1</sup></a>
                <div className="butns">
                    <button className="learn">Learn more</button>
                    <button className="try">Try it free</button> 
                </div>
            </div>
            <div className="mac">
                <div className="macb">
                    <h1>MacBook Pro 14"</h1>
                </div>
                <p className="desc">supercharged by M5.</p>
                <div className="butns">
                    <button className="learn">Learn more</button>
                    <button className="buymac">Buy</button>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Section4;