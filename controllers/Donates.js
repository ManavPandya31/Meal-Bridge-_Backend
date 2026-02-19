
const Donateros = require("../models/Donates.js")
const sendMail = require("../utils/mailer.js")
const User = require("../models/user.js")

const addFoodDonate = async (req, res) => {
    try {
        const { donorName, phone, address, addressLink, foodDetails } = req.body;

        if (!donorName || !phone || !address || !foodDetails) {
             return res.status(400).json({
             status: "error",
             message: "All required fields are mandatory (donorName, phone, address, foodDetails)."
    });
}
        const parsedFoodDetails = JSON.parse(foodDetails);
        const files = req.files || [];

        const foodDetailsWithImages = parsedFoodDetails.map((item, index) => ({
            ...item,
            image: files[index] ? files[index].filename : null,
        }));

        const addDonates = new Donateros({
            donorName,
            phone,
            address,
            addressLink,
            foodDetails: foodDetailsWithImages,
        });

        await addDonates.save();

        const getNgo = await User.find({ role: "ngo" });

        for (const ngo of getNgo) {
            try {
                const foodItemsHTML = foodDetailsWithImages.map((item) => `
  <div style="margin-bottom: 15px; padding: 10px; border: 1px solid #ccc;">
    <p><strong>Food Type:</strong> ${item.foodType}</p>
    <p><strong>Serves:</strong> ${item.people} people</p>
    ${item.image ? `<img src="http://localhost:5000/uploads/${item.image}" alt="Food Image" style="width: 100%; max-width: 300px; height: auto; border-radius: 5px;" />` : ''}
  </div>
`).join("");

                const emailResult = await sendMail(
                    ngo.email,
                    "New Food Donation Available",
                    `
    <h3>New Food Donation from ${donorName}</h3>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Location:</strong> ${address}</p>
    <p><a href="${addressLink}" target="_blank">📍 View on Map</a></p>
    <h4>🍱 Food Details:</h4>
    ${foodItemsHTML}
  `
                );


                if (!emailResult.success) {
                    console.error(`Failed to send email to ${ngo.email}:`, emailResult.error);
                }
            } catch (emailError) {
                console.error(`Error sending to ${ngo.email}:`, emailError.message);
            }
        }

        res.status(201).json({
            status: "success",
            message: "Food donation added successfully.",
        });

    } catch (err) {
        console.error("❌ API Error:", err);
        res.status(500).json({ error: err.message });
    }
};

const FoodAvilable = async (req, res) => {
    try {
        const donations = await Donateros.find({ status: "pending" });
        res.status(201).json({
            status: "success",
            message: "Food donation Fetch successfully.",
            data: donations
        });

    } catch (err) {
        console.error("❌ API Error:", err);
        res.status(500).json({ error: err.message });
    }
};


module.exports = { addFoodDonate, FoodAvilable };