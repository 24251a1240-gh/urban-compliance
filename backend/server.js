// Import required packages
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Report = require("./models/Report");
const BuilderPlan = require("./models/BuilderPlan");
const User = require("./models/User");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const authMiddleware = require("./middleware/authMiddleware");
const upload = require("./middleware/uploadMiddleware");

// CREATE APP
const app = express();

// MONGODB CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// STATIC FOLDER
app.use("/uploads", express.static("uploads"));

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});


// ============================
// REGISTER API
// ============================

app.post("/api/register", async (req, res) => {

  try {

    const { name, email, password, role } = req.body;

    // CHECK EXISTING USER
    const existingUser = await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({
        message: "User already exists",
      });

    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // CREATE USER
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role,
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Registration failed",
    });

  }

});


// ============================
// LOGIN API
// ============================

app.post("/api/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    // FIND USER
    const user = await User.findOne({ email });

    if (!user) {

      return res.status(400).json({
        message: "User not found",
      });

    }

    // CHECK PASSWORD
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {

      return res.status(400).json({
        message: "Invalid password",
      });

    }

    // CREATE TOKEN
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.json({
      message: "Login successful",

      token,

      user: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Login failed",
    });

  }

});


// ============================
// CREATE REPORT
// ============================

app.post(
  "/api/reports",
  authMiddleware,
  async (req, res) => {

    try {

      const newReport = new Report(req.body);

      await newReport.save();

      res.status(201).json({
        message: "Report submitted successfully",
        report: newReport,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Error saving report",
      });

    }

  }
);


// ============================
// UPLOAD BUILDER PLAN
// ============================

app.post(
  "/api/builder-plans",
  authMiddleware,
  upload.single("file"),

  async (req, res) => {

    try {

      const newPlan = new BuilderPlan({

        projectName: req.body.projectName,

        location: req.body.location,

        description: req.body.description,

        uploadedBy: req.body.uploadedBy,

        file: req.file.path,

      });

      await newPlan.save();

      res.status(201).json({
        message: "Builder plan uploaded successfully",
        plan: newPlan,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Error uploading plan",
      });

    }

  }
);


// ============================
// GET REPORTS
// ============================

app.get("/api/reports", async (req, res) => {

  try {

    const reports = await Report.find()
      .sort({ createdAt: -1 });

    res.json(reports);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error fetching reports",
      error: error.message,
    });

  }

});


// ============================
// GET BUILDER PLANS
// ============================

app.get("/api/builder-plans", async (req, res) => {

  try {

    const plans = await BuilderPlan.find()
      .sort({ createdAt: -1 });

    res.json(plans);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error fetching builder plans",
      error: error.message,
    });

  }

});


// ============================
// UPDATE REPORT STATUS
// ============================

app.put(
  "/api/report/:id",
  authMiddleware,

  async (req, res) => {

    try {

      // GOVERNMENT ONLY
      if (req.user.role.toLowerCase() !== "government") {

        return res.status(403).json({
          message: "Access denied",
        });

      }

      const { status } = req.body;

      const updatedReport =
        await Report.findByIdAndUpdate(

          req.params.id,

          { status },

          { new: true }

        );

      if (!updatedReport) {

        return res.status(404).json({
          message: "Report not found",
        });

      }

      res.json({
        message: "Status updated successfully",
        report: updatedReport,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Error updating report",
        error: error.message,
      });

    }

  }
);


// ============================
// UPDATE BUILDER PLAN STATUS
// ============================

app.put(
  "/api/builder-plan/:id",
  authMiddleware,

  async (req, res) => {

    try {

      // GOVERNMENT ONLY
      if (req.user.role.toLowerCase() !== "government") {

        return res.status(403).json({
          message: "Access denied",
        });

      }

      const { status } = req.body;

      const updatedPlan =
        await BuilderPlan.findByIdAndUpdate(

          req.params.id,

          { status },

          { new: true }

        );

      if (!updatedPlan) {

        return res.status(404).json({
          message: "Builder plan not found",
        });

      }

      res.json({
        message: "Builder plan updated successfully",
        plan: updatedPlan,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message: "Error updating builder plan",
        error: error.message,
      });

    }

  }
);


// ============================
// START SERVER
// ============================

const PORT = 5000;

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);

});

