const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    location: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    buildingType: {
      type: String,
      required: true,
    },

    reporter: {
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

module.exports = mongoose.model("Report", reportSchema);