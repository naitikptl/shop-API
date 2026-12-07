const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const cookieparser = require("cookie-parser");
const app = express();
const corsOptions = {
  // origin: true, // This allows all origins - use only for development
  // optionsSuccessStatus: 200,

  origin: true,

  credentials: true,

  optionsSuccessStatus: 200,
};

app.use(express.json());
app.use(cookieparser());
app.use(cors(corsOptions));

// user routes
const userRoute = require("./routes/userRoutes");
app.use("/api", userRoute);
app.use("/api/profile", userRoute);

// category routes

const categoryRoute = require("./routes/categoryRoutes");
app.use("/api", categoryRoute);
app.use("/api/category", categoryRoute);

// product routes
const productRoutes = require("./routes/productRoutes");
app.use("/api", productRoutes);
app.use("/api/product", productRoutes);

const port = process.env.PORT;
const server = app.listen(port, () => {
  console.log(`server start on ${port}`);
});
