const express = require('express');
const upload = require('../middleware/upload');
const { uploadImage } = require('../controllers/imagecontroller');


const router = express.Router()

router.post('/image',upload.single('image'),uploadImage)

module.exports=router

