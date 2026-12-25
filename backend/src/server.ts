// Entry poinnt of the backend root

import "dotenv/config";
import express from "express";

const PORT = process.env.PORT ?? 8000;
const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "server is up and running",
  });
});

app.listen(PORT, () => {
  console.log(`server is up and running on PORT:${PORT}`);
});
