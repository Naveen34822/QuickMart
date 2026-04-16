import mongoose from "mongoose";
const ProductSchema = new mongoose.Schema({
    name:{
        type: String,
        required : [true,"Product name is required"],
        trim : true
    },
    category:{
        type: String,
        required : [true,"Category is required"],
        trim : true
    },
    price:{
        type : Number,
        required : [true , " Price is required"],
        min : [1, "Price must be atleast 1"]
    },
    originalPrice:{
        type : Number,
        required : [true, "Original Price must be required"],
        min : [1, "Original Price atleast 1"]
    },
    image: {
      type: String,
      default: '',
    },
    quantity: {
      type: String,
      default: '',
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    tags: {
      type: String,
      default: '',
    },
},{
    timestamps : true //adds created and updated automatically
}
)
const Product = mongoose.model("Product" , ProductSchema)
export default Product