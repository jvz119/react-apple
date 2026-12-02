import React from 'react'
import watch from "./resources/hero_logo_watch_series_11__f2ctjn8ul926_small_2x.png"

function Section2() {
  return (
    <section className="watch">
        <div className="watch-series">
            <img src= {watch} alt="watch" />
        </div>
        <div>
            <p className="desc">Turn resolutions into routines. <br /> Quit quitting your fitness goals.</p>
        </div>
        <div className="btns">
        <button className="learn">Learn more</button>
        <button className="buy">Buy</button>
        </div>
    </section>
  )
}

export default Section2;