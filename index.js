const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Product = require("./models/products.model.js");
const productRoute = require("./routes/product.route.js");

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.listen(3000, () => {
  console.log("server is running on port 3000");
});

//routes
app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("Hello From Node Api vikrant");
});


mongoose
  .connect(
    "mongodb+srv://vikrantahir1_db_user:eqiLXur8mHJClbEB@cluster0.egc45ra.mongodb.net/Node-API?appName=Cluster0"
  )
  .then(() => {
    console.log("Connected To Database");
  })
  .catch(() => {
    console.log("not connected");
  });
