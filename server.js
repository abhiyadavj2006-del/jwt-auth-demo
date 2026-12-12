const express=require('express');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const app=express(); app.use(express.json());
const SECRET=process.env.JWT_SECRET||'dev-only-change-me';
const users=new Map();
app.post('/register',async(req,res)=>{
  const {email,password}=req.body||{};
  if(!email||!password) return res.status(400).json({error:'email and password required'});
  if(users.has(email)) return res.status(409).json({error:'user exists'});
  users.set(email, await bcrypt.hash(password,10));
  res.status(201).json({message:'registered'});
});
app.post('/login',async(req,res)=>{
  const {email,password}=req.body||{};
  const hash=users.get(email);
  if(!hash||!(await bcrypt.compare(password||'',hash))) return res.status(401).json({error:'invalid credentials'});
  res.json({token:jwt.sign({sub:email},SECRET,{expiresIn:'1h'})});
});
function auth(req,res,next){
  const token=(req.headers.authorization||'').replace('Bearer ','');
  try{req.user=jwt.verify(token,SECRET);next();}catch{res.status(401).json({error:'invalid token'});}
}
app.get('/me',auth,(req,res)=>res.json({email:req.user.sub}));
app.listen(process.env.PORT||3000,()=>console.log('auth demo listening'));
