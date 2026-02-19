const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: Number, required: true },
  organizationName : {type: String, default : null},
  role: { 
    type: String, 
    enum: ["donor", "admin", "ngo"], 
    default: "donor"
  },
  registrationNumber : { type: String, default : null },
  password: { type: String, required: true },

  isApproved: {
    type: Boolean,
    default: function () {
      return this.role !== "ngo"; // NGOs are false by default
    }
  }
});


userSchema.pre("save", async function (next) {
  
    // Only hash the password if it was modified
    if (!this.isModified("password")) return next();
  
    try {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
      next(); // Continue saving
    } catch (err) {
      next(err); // Pass error to Express
    }
  });

module.exports = mongoose.model("User", userSchema);