const express = require("express");
const User = require("../models/user.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const registerUser = async (req, res) => {
    try {
        const { name, email, phone, password, role, organizationName, registrationNumber } = req.body;

        // Check if email exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        const isApproved = role === "ngo" ? false : true;

        // Create a new user
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ name, email, password: hashedPassword, phone, role, organizationName, registrationNumber, isApproved });
        await user.save();

        res.status(201).json({ status: "success", message: "User registered successfully", user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        // Check if user exists
        const user = await User.findOne({ email, role });
        if (!user) {
            return res.status(400).json({ status: "fail", message: "No user found with this role" });
        }

        //ngo approval check
        if (user.role === "ngo" && !user.isApproved) {
            return res.status(403).json({
                status: "fail",
                message: "Your NGO account is not approved yet",
            });
        }

        // Generate JWT Token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            'test key',
            { expiresIn: "7d" }
        );

        res.status(200).json({
            status: "success",
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isApproved: user.isApproved
            },
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET unapproved NGOs
const unapproved = async (req, res) => {
    try {
      const ngos = await User.find({ role: "ngo", isApproved: false });
      res.status(200).json(ngos);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  // PUT disapprove NGO
const unapprove = async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, { isApproved: false });
        res.status(200).json({ message: "NGO disapproved" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

  
  // PUT approve NGO
  const approved = async (req, res) => {
    try {
      await User.findByIdAndUpdate(req.params.id, { isApproved: true });
      res.status(200).json({ message: "NGO approved" });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  //delete api
  const remove = async (req, res) => {
    try {
        console.log("Deleting user with ID:", req.params.id);
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        if (!deletedUser) {
            return res.status(404).json({ message: "NGO not found" });
        }
        res.status(200).json({ message: "NGO deleted successfully" });
    } catch (error) {
        console.error("Error deleting NGO:", error);
        res.status(500).json({ message: "Server error while deleting NGO" });
    }
};


module.exports = { registerUser, getUsers, loginUser, unapproved, approved, remove, unapprove };
