const express = require("express");
const { addFoodDonate, FoodAvilable } = require("../controllers/Donates");
const Donates = require("../models/Donates");

const router = express.Router();

const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });



router.post("/addFoodDonate", upload.array("foodImages"), addFoodDonate);
router.get("/foodAvilable", FoodAvilable);
router.post("/foodAccept", FoodAvilable);

router.get("/available", async (req, res) => {
    try {
        const donations = await Donates.find({ status: "pending" });
        res.json(donations);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});


router.post("/accept/:id", async (req, res) => {
    const { id } = req.params;
    const { ngoName } = req.body;

    try {
        const donation = await Donates.findById(id);

        if (!donation) return res.status(404).json({ message: "Donation not found" });

        if (donation.status === "accepted") {
            return res.status(400).json({ message: "Already accepted by another NGO" });
        }

        donation.status = "accepted";
        donation.acceptedBy = ngoName;
        await donation.save();

        res.json({ message: "Donation accepted successfully" });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});


// Route to fetch donation history for an NGO
router.get("/history/:ngoName", async (req, res) => {
    const { ngoName } = req.params;

    try {
        const donations = await Donates.find({
            status: "accepted",
            acceptedBy: ngoName
        });

        res.json(donations);
    } catch (err) {
        console.error("Error fetching history:", err);
        res.status(500).json({ error: "Server error" });
    }
});



module.exports = router;