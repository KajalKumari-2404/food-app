const foodModel = require("../models/foodModel");
const orderModel = require("../models/orderModel");

//Create food
const createFoodController = async (req,res) => {
    try {
        console.log("Controller Hit");
        const {title,description,price,imageUrl,foodTags,category,code,isAvailable,resturant,rating} = req.body;

        //validation
        if(!title || !description || !price || !resturant){
            return res.status(500).send({
                success:false,
                message:'Please provide all fields'
            })
        }
        const newFood = new foodModel({title,description,price,imageUrl,foodTags,category,code,isAvailable,resturant,rating});
        await newFood.save()
        res.status(200).send({
            success:true,
            message:'New Food item created',
            newFood,
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in create food api',
            error
        })
    }
};

//Get all foods
const getAllFoodsController = async (req,res) => {
    try {
        const foods = await foodModel.find({})
        // console.log(foods);
        if(foods.length===0) {
            return res.status(404).send({
                success:false,
                message:'No food items was found'
            });
        }
        res.status(200).send({
            success:true,
            totalFoods: foods.length,
            foods,
        });
    } catch (error){
        // console.log("ERROR => ")
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in get all foods api',
            error
        })
    }
};


// Get single food
const getSingleFoodController = async (req,res) => {
    try {
        const foodId = req.params.id
        if(!foodId){
            return res.status(404).send({
                success:false,
                message:'Please provide id'
            })
        }
        const food = await foodModel.findById(foodId)
        if(!food){
            return res.status(404).send({
                success:false,
                message:'No food found with this id'
            })
        }
        res.status(200).send({
            success:true,
            food,
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in get single food api',
            error
        })
    }
};


// Get food by resturant
const getFoodByResturantController = async (req,res) => {
    try {
        const resturantId = req.params.id
        if(!resturantId){
            return res.status(404).send({
                success:false,
                message:'Please provide id'
            })
        }
        const food = await foodModel.find({ resturant:resturantId });
        // console.log(food);
        if(!food){
            return res.status(404).send({
                success:false,
                message:'No food found with this id'
            })
        }
        res.status(200).send({
            success:true,
            message:'Food base on resturant',
            food,
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in get single food api',
            error
        })
    }
};


// Update food item
const updateFoodController = async (req,res) => {
    try {
        const foodId = req.params.id
        if(!foodId){
            return res.status(404).send({
                success:false,
                message:'No food id was found'
            })
        }
        const food = await foodModel.findById(foodId)
        if(!food){
            return res.status(500).send({
                success:false,
                message:'No food found'
            })
        }
        const { title,description,price,imageUrl,foodTags,category,code,isAvailable,resturant,rating, } = req.body

        const updateFood = await foodModel.findByIdAndUpdate(foodId, { 
            title,
            description,
            price,
            imageUrl,
            foodTags,
            category,
            code,
            isAvailable,
            resturant,
            rating,
       }, {new:true});
       res.status(200).send({
        success:true,
        message:'Food item was updated',
       });
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in update food api',
            error
        })
    }
};


// delete food item
const deleteFoodController = async (req,res) => {
    try {
        const foodId = req.params.id
        if(!foodId){
            return res.status(404).send({
                success:false,
                message:'provide food id'
            })
        }
        const food = await foodModel.findById(foodId)
        if(!food){
            return res.status(500).send({
                success:false,
                message:'No food found with this id'
            })
        }
        await foodModel.findByIdAndDelete(foodId);
        res.status(200).send({
            success:true,
            message:'Food item deleted successfully'
        });

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in delete food api',
            error
        })
    }
};


// Place order
const placeOrderController = async (req,res) => {
    try {
        const { cart } = req.body
        if(!cart){
            return res.status(500).send({
                success:false,
                message:'Please provide cart or payment method'
            })
        }
        let total = 0
        //calculate
        cart.map((i) => {
            total += i.price
        })

        const newOrder = new orderModel({
            foods:cart,
            payment:total,
            buyer:req.user.id
        });
        await newOrder.save();

        res.status(201).send({
            success:true,
            message:'Order placed successfully',
            newOrder,
        });

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in place order Api',
            error
        })
    }
};


// change order status
const orderStatusController = async (req,res) => {
    try {
        const orderId = req.params.id
        if(!orderId){
            return res.status(404).send({
                success:false,
                message:'Please provide valid order id'
            })
        }
        const {status} = req.body
        const order = await orderModel.findByIdAndUpdate(orderId,{status}, {new:true})
        res.status(200).send({
            success:true,
            message:'Order status updated'
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in order status api',
            error
        })
    }
};



module.exports = { createFoodController, getAllFoodsController, getSingleFoodController, getFoodByResturantController, updateFoodController, deleteFoodController, placeOrderController, orderStatusController };