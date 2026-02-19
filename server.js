const dotenv = require("dotenv");
const path = require("path");
const express = require("express");
const connectDB = require("./db");
const Cors = require("cors")


const User = require("./routes/userRoutes.js")
const Doner = require("./routes/Donates.js")
const Join = require("./routes/joinus.js");
const contact = require('./routes/contact.js');
const query = require('./routes/query.js');



dotenv.config();
connectDB();


const app = express();
const PORT = 5000;

// Connect to MongoDB
connectDB();
app.use(Cors())
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/uploads/resume', express.static(path.join(__dirname, '/uploads/resume')));


// Routes
app.use("/api/users",User);
app.use("/api/Doner",Doner);
app.use("/api/join", Join);
app.use('/api/contact', contact);
app.use('/api/query', query);

app.get("/", (req, res) => {
  res.send("MealBridge API is running...");
});


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));