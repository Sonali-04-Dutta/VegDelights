import React from 'react'
import {data} from "../restApi.json"
function Qualities() {
  return (
      <section className='qualities' id='qualities'>
          <div className="container">
              <div className="card">
              <div className="quality-food">
                  <img src="quality_food.svg" alt="" />
                   <p className='title'>QUALITY FOOD</p>
              <p className='description'>
                Crafted with the finest ingredients, delivering <br />unmatched vegetarian excellence.
              </p>
              </div>
              <div className="super-taste">
                  <img src="super_taste.svg" alt="super_taste" />
                  <p className='title'>SUPER TASTE</p>
                  <p className='description'>A burst of authentic taste, crafted to satisfy every craving</p>
              </div>
              <div className="fast-delivery">
                  <img src="fast_delivery.svg" alt="fast-delivery" />
                  <p className='title'>FAST DELIVERY</p>
                  <p className='description'>Fresh vegetarian meals, delivered swiftly to your doorstep.</p>
                  </div>
                  </div>
              
      </div>
      
      </section>
  )
}

export default Qualities
