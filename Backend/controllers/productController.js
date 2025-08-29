import {v2 as cloudinary} from 'cloudinary'
import ProductModel from "../models/productModel.js"
//function for add product
const addProduct  = async(req,res)=>{
    try{
        const {name,description,price,category,subCategory,sizes,bestseller}=req.body
        const image1=req.files.image1 && req.files.image1[0]
        const image2=req.files.image2 && req.files.image2[0]
        const image3=req.files.image3 && req.files.image3[0]
        const image4=req.files.image4 && req.files.image4[0]
        const images=[image1,image2,image3,image4].filter((item)=>item != undefined)
        const imagesUrl=await Promise.all(
            images.map(async(item)=>{
                let result =await cloudinary.uploader.upload(item.path,{resource_type:'image'})
                return {
                    url:result.secure_url,
                    public_id:result.public_id
                }
            })
        )
        const productData={
            name,
            description,
            category,
            price:Number(price),
            subCategory,
            bestSeller:bestseller==='true'? true : false,
            sizes:JSON.parse(sizes),
            image:imagesUrl,
            date: Date.now()
        }
        console.log(productData)
        const product=new ProductModel(productData)
        await product.save()
        res.json({success:true,message:"product added"})
    }
    catch(error){
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

//function for list product
const listProducts  = async(req,res)=>{
    try{
        const products=await ProductModel.find({})
        console.log(products)
        res.json({success:true,products})
    }
    catch(error){
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

//function for remove product
const removeProduct  = async(req,res)=>{
    try {
    const id=req.body.productId
    console.log(id)
    const product = await ProductModel.findById(id)
    if (!product) {
      return res.json({ success: false, message: "Product not found" })
    }

    // Delete associated images from Cloudinary
    if (product.image && Array.isArray(product.image)) {
      await Promise.all(
        product.image.map(async (img) => {
          const publicId = img.public_id // expects image: [{ url, public_id }]
          if (publicId) {
            await cloudinary.uploader.destroy(publicId)
          }
        })
      )
    }

    // Delete product from database
    await ProductModel.findByIdAndDelete(id)

    res.json({ success: true, message: "Product and images removed" })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

//function for single product
const singleProduct  = async(req,res)=>{
     try{
        const {productId}=req.body
        const product=await ProductModel.findById(productId)
        res.json({success:true,product})
    }
    catch(error){
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

export {listProducts,addProduct,removeProduct,singleProduct}