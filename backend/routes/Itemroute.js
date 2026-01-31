const itemcontroller = require('../controllers/itemcontroller');
const express = require("express");
const router = express.Router();

router.post('/items',itemcontroller.createitem);
router.get('/items',itemcontroller.getitems);
router.put(`/items/:id`,itemcontroller.updateitems);
router.delete(`/items/:id`,itemcontroller.deleteItem);

module.exports = router;
