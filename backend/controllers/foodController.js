import foodModel from "../models/foodModel.js";

// ------------------ Add Food ------------------
export const addFood = async (req, res) => {
    try {
        const newFood = new foodModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category: req.body.category,
            image: req.file.filename
        });

        await newFood.save();

        res.json({ success: true, message: "Food added successfully!" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// ------------------ List Food ------------------
export const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({});

        const foodsWithURL = foods.map(food => ({
            ...food._doc,
            image: `http://localhost:4000/uploads/${food.image}`
        }));

        res.json({ success: true, data: foodsWithURL });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


// ------------------ Remove Food ------------------
export const removeFood = async (req, res) => {
    try {
        await foodModel.findByIdAndDelete(req.body.id);

        res.json({ success: true, message: "Food removed successfully!" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};
