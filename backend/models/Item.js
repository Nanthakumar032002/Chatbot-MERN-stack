const mongoose = require('mongoose');

const itemschema = new mongoose.Schema({
    name:{type:String,required:true},
    description: {type:String},
    image : {type:String}
})

const Item  = mongoose.model('Item',itemschema);

module.exports = Item;  



