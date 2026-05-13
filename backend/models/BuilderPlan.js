const mongoose = require("mongoose");

const builderPlanSchema = new mongoose.Schema(
  {
    projectName: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    uploadedBy: {
      type: String,
      required: true,
    },

    file: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("BuilderPlan", builderPlanSchema);