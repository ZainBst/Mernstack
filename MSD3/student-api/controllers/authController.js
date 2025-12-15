const jwt=require('jsonwebtoken');
exports.login=(req,res)=>{
    const{username,password}=req.body;
    if(username==="admin"&& password==="1234"){
        const token=jwt.sign({user:username},process.env.JWT_SECRET,{expiresIn:'1h'});
        res.json({token});
    }
    else{
        res.status(401).json({messages:'Invaild Credential'});
    }
};