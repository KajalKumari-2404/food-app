const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const { createResturantController, getAllResturantController, getResturantByIdController, deleteResturantController } = require("../controllers/resturantController");


const router = express.Router();


//routes
//CREATE RESTURANT || METHOD POST
router.post('/create', authMiddleware, createResturantController)

//get all resturants || GET
router.get('/getAll', getAllResturantController);

//get resturant by id || GET
router.get('/get/:id', getResturantByIdController)

//Delete resturant || DELETE
router.delete('/delete/:id', authMiddleware, deleteResturantController)

module.exports = router;