import Order from "../models/orderModel.js";

export const createOrder = async (req,res)=>{
  const {items,total} = req.body;
  if(!req.user.mobile) return res.status(400).json({message:"Add mobile number for WhatsApp"});
  const order = await Order.create({
    userId:req.user._id,
    name:req.user.name,
    phone:req.user.mobile,
    items,
    total
  });

  const msgItems = items.map(i=>`${i.quantity} x ${i.productId}`).join(", ");
  const whatsappUrl = `https://wa.me/${req.user.mobile}?text=Order:%20${msgItems}%20Total:%20${total}`;

  res.status(201).json({orderId:order._id, whatsappUrl});
}

export const notifyAdmin = async (req,res)=>{
  // Here you can integrate email or WhatsApp to admin
  res.json({message:"Admin notified"});
}

export const listOrders = async (req,res)=>{
  const orders = await Order.find().populate("userId","name email mobile");
  res.json(orders);
}

export const updateOrderStatus = async (req,res)=>{
  const order = await Order.findById(req.params.id);
  if(!order) return res.status(404).json({message:"Order not found"});
  order.status = req.body.status || order.status;
  const updated = await order.save();
  res.json(updated);
}
