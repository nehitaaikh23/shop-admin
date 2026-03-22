import React from 'react'
import './ListProduct.css'
import { useState } from 'react'
import { useEffect } from 'react';
import cross_icon from '../../assets/cross_icon.png'
import { Link } from 'react-router-dom'
import dotenv from 'dotenv'

dotenv.config();

const ListProduct = () => {

  const [allproducts, setAllProducts] = useState([]);

  const fetchInfo = async() => {
    await fetch(`${import.meta.env.VITE_API_URL}/allproducts`)
    .then((resp) => resp.json())
    .then((data) =>{ setAllProducts(data)})
  }

  useEffect(() => {
    fetchInfo();
  },[])

  const removeProduct = async(id) => {
    await fetch(`${import.meta.env.VITE_API_URL}/removeproduct`,{
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": 'application/json',
      },
      body: JSON.stringify({id:id})
    })
    await fetchInfo();
  }

  return (
    <div className='list-product'>
        <h1>All Products List</h1>
        <div className="list-product-format-main">
          <p>Products</p>
          <p>Title</p>
          <p>Old Price</p>
          <p>New Price</p>
          <p>Category</p>
          <p>Remove</p>
        </div>
        <div className="list-product-all-products">
          <hr />
          {allproducts.map((product, i) => {
            return(
              <div className="list-product-format-main list-product-format" key={i}>
                <img src={product.image} alt="" className="list-product-title" />
                <p>{product.name} <Link to={`/editproduct/${product.id}`}><span>Edit</span></Link></p>
                <p>{product.old_price}</p>
                <p>{product.new_price}</p>
                <p>{product.category}</p>
                <img src={cross_icon} alt="" className="list-product-remove-icon" onClick={() => {removeProduct(product.id)}}/>
              </div>
            )
          })}
        </div>
    </div>
  )
}

export default ListProduct