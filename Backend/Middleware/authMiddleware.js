import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  try {
    const token = req.headers["authorization"]?.split(" ")[1]; // Bearer TOKEN
    if (!token) return res.status(401).json({ msg: "No token, access denied" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;  // attach user info to request
    next();
  } catch (err) {
    res.status(401).json({ msg: "Invalid token" });
  }
};

// Optional: Admin check
export const admin = (req, res, next) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Access denied" });
  next();
};
