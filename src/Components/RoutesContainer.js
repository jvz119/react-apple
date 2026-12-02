import React from 'react'
import Main from './Main';
import Mac from "./Mac/Mac"
import Iphone from './Iphone';
import Four04 from './Four04';
import ProductDetail from "./LearnMore/ProductDetail"
import {BrowserRouter, Route, Routes} from "react-router-dom"

function RoutesContainer() {
  return (
    <div>
        <Routes>
        <Route path="/" element={<Main/>}/>
        <Route path="/Mac" element={<Mac/>}/>
        <Route path="/iphone/" element={<Iphone />} />
        <Route path="*" element={<Four04/>}/>
        <Route path='/iphone/:productID' element={<ProductDetail/>}/>
      </Routes>
    </div>
  )
}

export default RoutesContainer