import React, { useEffect } from 'react'
import './AddProduct.css'
import upload_area from '../../assets/upload_area.svg'
import { useState } from 'react'
import { data, useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import dotenv from 'dotenv'

dotenv.config()



const AddProduct = () => {

    const {productId} = useParams();

    const [pageState, setPageState] = useState("Add Product");

    const [image, setImage] = useState(false);
    
   
        const [productDetails, setProductDetails] = useState({
        name: '',
        image: '',
        category: '',
        new_price: 0,
        old_price: 0,
    })

        useEffect(() => {
        if(productId){
        fetch(`${import.meta.env.VITE_API_URL}/editproductentry`,{
            method: "POST",
            headers: {
                Accept: "application/form-data",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({id:productId}),
        }).then((resp) => resp.json()).then((data) => {setProductDetails(data);});

        }
    },[])

    const changeHandler = (e) => {
        setProductDetails({...productDetails,[e.target.name]:e.target.value});
    }

    const imageHandler = (e) => {
        setImage(e.target.files[0]);
    }

    const addProduct = async() => {
        console.log(productDetails);
        let responseData;
        let product = productDetails;

        let formData = new FormData();
        formData.append('product',image);

        await fetch(`${import.meta.env.VITE_API_URL}/upload`,{
            method: "POST",
            headers: {
                Accept: 'application/json',
            },
            body: formData,
        }).then((resp) => resp.json()).then((data)=>{responseData=data});

        if(responseData.success){
            product.image = responseData.img_url;
            console.log(product);
            await fetch(`${import.meta.env.VITE_API_URL}/addproduct`,{
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(product),
            }).then((resp) => resp.json()).then((data)=>{
                data.success ? alert("Product Added Successfully!") : alert('Failed to Add Product')
            })
        }
    }

    const updateProduct = async() => {
        let responseData
        let product = productDetails;

        let formData = new FormData();
        formData.append('product',image);

        await fetch(`${import.meta.env.VITE_API_URL}/upload`,{
            method: "POST",
            headers: {
                Accept: 'application/json',
            },
            body: formData,
        }).then((resp) => resp.json()).then((data)=>{responseData=data; console.log(data)});

        if(responseData.success){
            product.image = responseData.img_url;
            await fetch(`${import.meta.env.VITE_API_URL}/updateproduct`,{
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({id:productId, ...product})
        }).then((resp) => resp.json()).then((data) => alert("Successfully Updated"));}
    };


  return (
    <div className='add-product'>
        <h1>{productId?"Edit Product":"Add Product"}</h1>
        <div className="add-product-item-field">
            <p>Product Title</p>
            <input type="text" value={productDetails.name} onChange={changeHandler} name='name' placeholder='Enter Here'/>
        </div>
        <div className="add-product-price">
            <div className="add-product-item-field">
                <p>Original Price</p>
                <input type="number" value={productDetails.old_price} onChange={changeHandler} name='old_price' placeholder='Type Here'/>
            </div>
            <div className="add-product-item-field">
                <p>New Price</p>
                <input type="number" value={productDetails.new_price} onChange={changeHandler} name='new_price' placeholder='Type Here'/>
            </div>
        </div>
        <div className="add-product-item-field">
            <p>Product Category</p>
            <select name="category" value={productDetails.category} onChange={changeHandler} className='add-product-selector'>
                <option value="women">Women</option>
                <option value="men">Men</option>
                <option value="kid">Kids</option>
            </select>
        </div>
        <div className="add-product-item-field">
            <label htmlFor="file-input">
                <img src={image ? URL.createObjectURL(image) : productDetails.image ? productDetails.image : upload_area} alt="" className='add-product-thumbnail-image'/>
            </label>
            <input type="file" onChange={imageHandler} name='image' id='file-input' hidden/>
        </div>
        {productId? <button className='add-product-btn' onClick={updateProduct}>UPDATE</button> :<button className='add-product-btn' onClick={addProduct}>ADD</button>}
    </div>
  )
}

export default AddProduct