const express = require("express");

const authMiddleware = require("../middlewares/authMiddleware");
const { createFoodController, getAllFoodsController, getSingleFoodController, getFoodByResturantController, updateFoodController, deleteFoodController, placeOrderController, orderStatusController } = require("../controllers/foodController");
const adminMiddleware = require("../middlewares/adminMiddleware");

const router = express.Router();


//routes
//Create food
router.post('/create', authMiddleware, createFoodController);

//Get all foods
router.get('/getAll', getAllFoodsController);


//get single food
router.get('/get/:id', getSingleFoodController)


//get food by resturant
router.get('/getByResturant/:id', getFoodByResturantController)


//Update food
router.put('/update/:id', authMiddleware, updateFoodController)

//delete food item
router.delete('/delete/:id', authMiddleware, deleteFoodController)


// Place order
router.post('/placeorder', authMiddleware, placeOrderController)

//Order status
router.post('/orderStatus/:id', authMiddleware, adminMiddleware, orderStatusController)


module.exports = router;