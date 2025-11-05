const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const cookieParser = require('cookie-parser');
dotenv.config();
const connectDB = require('./config/db'); 
const userRoutes = require('./routes/userRoutes.js');
const journalRoutes = require('./routes/journalRoutes.js');


const app = express();


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(cookieParser());
 
// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// File uploads (static access, optional)
app.use("/uploads", express.static("uploads"));

// Routes
app.get("/", (req, res) => res.send(" MindNest API Running"));
app.use("/api/users", userRoutes);
app.use("/api/journal", journalRoutes);

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
