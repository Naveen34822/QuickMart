import Product from "../models/Product.js";
export const getAllProducts = async (req, res) =>{
    try {
        const products = await Product.find({inStock : true})
        res.status(200).json({
            success : true,
            count : products.length,
            products
        })
    } catch (err) {
        res.status(500).json({
            success : false,
            message : "Server error while fetching products"
        })
    }
}
