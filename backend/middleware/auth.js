const jwt = require("jsonwebtoken");

module.exports = (req,res,next)=>{
  const token = req.header("Authorization");

  if(!token) return res.status(401).json("Unauthorized");

  try{
    const verified = jwt.verify(token,"secret");
    req.user = verified;
    next();
  }catch{
    res.status(400).json("Invalid Token");
  }
};