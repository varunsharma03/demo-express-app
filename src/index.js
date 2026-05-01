import express from "express";
import dotenv from "dotenv";
dotenv.config();
const PORT = process.env.PORT || 3000;
console.log(PORT, "this is the port");
console.log(process.env.PORT, "this is the process.env.PORT");
const app = new express();
app.use("/health", (req, res) =>
  res.status(200).json({ status: true, message: "Server is running healthy" }),
);

app.listen(PORT, () => console.log(`Server is running at ${PORT}`));
