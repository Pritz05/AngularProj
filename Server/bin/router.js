(function () {
  const express = require("express");
  const router = express.Router();
  const packageInfo = require("../package.json");
  const userRouter = require("../modules/users/user-router");

  // Mount user router
  router.use("/api/users", userRouter);

  router.get("/api/health", function (req, res) {
    console.log("Health check endpoint hit");
    res.json(
      { 
        message: "Welcome to the API!", 
        author: packageInfo.author,
        version: packageInfo.version 
      });
  });

  module.exports = router;
})();
