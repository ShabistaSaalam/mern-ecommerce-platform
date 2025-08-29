import mongoose from "mongoose"
const productScheme= new mongoose.Schema({
    name: {
        type:String,
        required:true
    },
    description:{
        type:String,
        required: true
    },
    price:{
        type:Number,
        requried:true
    },
    image:{
        type:Array,
        requried:true
    },
    category:{
        type:String,
        requried:true
    },
    subCategory:{
        type:String,
        required:true
    },
    sizes:{
        type:Array,
        requried:true
    },
    bestSeller:{
        type:Boolean
    },
    date:{
        type:Number,
        requried:true
    }
})
const productModel=mongoose.models.product || mongoose.model('product',productScheme)
export default productModel