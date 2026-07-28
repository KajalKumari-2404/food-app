const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const { createController, getAllCatController, updateCatController, deleteCatController } = require("../controllers/categoryController");


const router = express.Router();


//routes
//CREATE category
router.post('/create', authMiddleware, createController);

//Get all category
router.get('/getAll',getAllCatController)

//Update category
router.put('/update/:id', authMiddleware, updateCatController)

//Delete category
router.delete('/delete/:id', authMiddleware, deleteCatController)

module.exports = router;