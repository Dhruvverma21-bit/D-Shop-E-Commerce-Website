import React from 'react'
import image1 from "../../assets/image1.jpg"
import "./Product.css"
import { useDispatch } from 'react-redux'
import { AddItem } from '../../redux/cartslice'
function product({name,image,price,id}) {
    let dispatch=useDispatch()

  return (
    <div className='Product'>
        <img src={image} alt="" />
        <div className="product-details">
            <p className='name'>{name}</p>
            <p className="price"> Rs {price}/-</p>
            <button onClick={()=>{
dispatch(AddItem({name:name,image:image,price:price,id:id}))
alert("Product Added Successfully..")
            }}>Add +</button>
        </div>

      
    </div>
  )
}

export default product
