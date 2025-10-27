import Product from "../models/productModel.js";

export const getAllProducts = async (req,res)=>{
  const products = await Product.find();
  res.json(products);
}

export const addProduct = async (req,res)=>{
  const newProduct = new Product(req.body);
  const saved = await newProduct.save();
  res.status(201).json(saved);
}

export const updateProduct = async (req,res)=>{
  const {name,description,price,stock,discount,sizes,image} = req.body;
  const product = await Product.findById(req.params.id);
  if(!product) return res.status(404).json({message:"Product not found"});
  product.name = name || product.name;
  product.description = description || product.description;
  product.price = price || product.price;
  product.stock = stock || product.stock;
  product.discount = discount || product.discount;
  product.sizes = sizes || product.sizes;
  product.image = image || product.image;
  const updated = await product.save();
  res.json(updated);
}

export const deleteProduct = async (req,res)=>{
  const product = await Product.findById(req.params.id);
  if(!product) return res.status(404).json({message:"Product not found"});
  await product.deleteOne();
  res.json({message:"Product deleted"});
}
