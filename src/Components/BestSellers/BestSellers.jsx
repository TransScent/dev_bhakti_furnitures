import React from 'react'
import './BestSellers.css'
import Item from '../Item/Item'

const BestSellers = (props) => {
  return (
    <div className='new-collections'>
      <h1>Best Sellers </h1>
      <hr />
      <div className="collections">
        {props.data.map((item,index)=>{
                return <Item id={item.id} key={index} name={item.name} image={item.image}  new_price={item.new_price} old_price={item.old_price}/>
            })}
      </div>
    </div>
  )
}

export default BestSellers
