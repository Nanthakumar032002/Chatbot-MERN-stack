const Items = require ('../models/Item');

const createitem = async(req,res)=>{
    try{
        const {name,description,image} = req.body;

        const newItem = await Items.create({name,description,image});
        res.status(201).json({
            success:true,
            message:'item created successfully',
            data:newItem
        })
    }
    catch(err){
        console.log(err)
    }
}

const updateitems = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description,image } = req.body;

        const findId = await Items.findById(id);
        if (!findId) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }

        findId.name = name || findId.name; 
        findId.description = description || findId.description;
        findId.image = image || findId.image

        await findId.save(); 

        res.status(200).json({
            success: true,
            message: 'Item updated successfully',
            data: findId
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error updating item',
            error: err.message
        });
    }
}

const getitems = async(req,res)=>{
    try{
        const items = await Items.find();
        res.status(200).json(items)
    }
    catch{
        console.log(err)
    }
}

const deleteItem = async (req,res)=>{
    try{
        const { id }= req.params 
       
        const findId = await Items.findByIdAndDelete(id);
        if(!findId) return res.status(404).json({success:false})
        res.status(200).json({
            success:true,
            data:findId
        })
    }
    catch(err){
        res.status(500).json({
            success:false
        })
    }
}


module.exports = {createitem,getitems,updateitems,deleteItem};

