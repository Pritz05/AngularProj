const mongoose = require("mongoose");

(function () {
  "use strict";

  const mongoUri = "mongodb://localhost:27017/local";

  function setUpConnection() {
    mongoose
      .connect(mongoUri)
      .then(() => {
        console.log("Connected to MongoDB");
      })
      .catch((err) => {
        console.error("MongoDB connection error:", err);
      });
  }

  module.exports = {
    setUpConnection: setUpConnection
  };
})();
