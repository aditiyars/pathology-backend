const express = require("express");
const cors = require("cors");
const doctorRoutes = require("./routes/doctorRoutes");
const examinationRoutes = require("./routes/examinationRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/doctors", doctorRoutes);
app.use("/api/examinations", examinationRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "API Formulir Pemeriksaan Patologi Anatomi",
    endpoints: {
      doctors: "/api/doctors",
      examinations: "/api/examinations",
    },
  });
});

module.exports = app;
