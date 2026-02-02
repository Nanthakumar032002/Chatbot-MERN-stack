const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const Signup = async (req,res)=>{
    try{
    const {name,email,password} = req.body;

    if(!name || !email || !password){
        return res.status(400).json({success:false,message:'all fields required'})
    }
    const checkit = await User.findOne({email});
    if(checkit){
        return res.status(409).json({success:false,message:'user already exist please login'})
    }
    const saltRounds = 10

    const hashpassword = await bcrypt.hash(password,saltRounds)
    console.log(hashpassword)

    const createuser = await User.create({name,email,password:hashpassword})
     
    return res.status(201).json({
            success:true,
            message:'signup  successfully',
            data:{
                id:createuser._id,
                name:createuser.name,
                email:createuser.email
            }
        })
    }
    catch(err){
        console.log(err.name)
    }
};

const Login = async (req,res)=>{
    try {
        const {email,password} = req.body;
        const findemail = await User.findOne({email});

        if(!findemail){
            return res.status(200).json({success:false,message:'user can not login please signup'});
        }
        
        const compare  = await bcrypt.compare(password,findemail.password)

        if(!compare){
            return res.status(300).json({success:false,message:'password incorrect'})
        }
        const token = jwt.sign(
        { id: findemail._id },
         process.env.JWT_SECRET,
         { expiresIn: '7d' }
    );

        return res.status(200).json({success:true,message:'login successfully',token,id:findemail._id} )
    }
    catch(err){
        return res.status(404).json({message:err.message})
    }
}

module.exports = {Signup,Login}

