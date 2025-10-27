import User from "../models/userModel.js";

export const updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: "User not found" });

  const { mobile, address } = req.body;
  if (mobile) user.mobile = mobile;
  if (address) user.address = address; // address is optional property
  await user.save();

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    mobile: user.mobile,
    gender: user.gender,
    address: user.address,
    token: req.headers.authorization?.split(" ")[1] || null
  });
};
