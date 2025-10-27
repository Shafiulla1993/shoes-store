import rateLimit from "express-rate-limit";

export const createOrderLimiter = rateLimit({
  windowMs: 15*60*1000,
  max: 30,
  message: 'Too many orders from this IP, please try later.'
});

export const notifyAdminLimiter = rateLimit({
  windowMs: 60*60*1000,
  max: 3,
  message: 'Too many admin notifications, please try later.'
});
