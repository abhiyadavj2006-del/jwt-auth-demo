// Reusable JWT guard (see server.js for the demo wiring)
const jwt=require('jsonwebtoken');
module.exports=(secret)=>(req,res,next)=>{try{req.user=jwt.verify((req.headers.authorization||'').replace('Bearer ',''),secret);next();}catch{res.status(401).json({error:'invalid token'});}};
