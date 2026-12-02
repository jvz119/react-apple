import React from 'react'
import fi from "./resources/fi.jpg"
import plur from "./resources/plur.jpg"
import shrin from "./resources/shrinl.jpg"
import down from "./resources/down.jpg"
import mor from "./resources/mor.jpg"
import td from "./resources/td.jpg"
import hijac from "./resources/hijac.jpg"

function Section7() {
  return (
    <section className="Ente">
    <h1 className="headi">Endless Entertainment</h1>
    <div className="slider">
        <div className="slides" id="slides">
        <div className="row">
            <div className="column">
                <div className="slide">
                <img src={fi}alt="" />
                <button>Stream now</button>
                </div>
            </div>
            <div className="column">
                <div className="slide">
                <img src={plur} alt="" />
                <button>Stream now</button>
                </div>
            </div>
            <div className="column">
                <div className="slide">
                <img src={shrin} alt="" />
                <button>Stream now</button>
                </div>
            </div>
            <div className="column">
                <div className="slide">
                <img src={down} alt=""/>
                <button>Stream now</button>
                </div>
            </div>
            <div className="column">
                <div className="slide">
                <img src={mor} alt="" />
                <button>Stream now</button>
                </div>
            </div>
            <div className="column">
                <div className="slide">
                <img src={td} alt="" />
                <button>Stream now</button>
                </div>
            </div>
            <div className="column">
                <div className="column">
                <img src={hijac} alt="" />
                <button>Stream now</button>
                </div>
            </div>
        </div>
        </div>
    </div>
</section>
  )
}

export default Section7