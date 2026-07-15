const express = require("express");

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "stock-prediction-api" });
});

app.listen(process.env.PORT || 4000, () => {
  console.log("API server ready");
});
