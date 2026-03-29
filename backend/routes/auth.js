const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/register", async (req, res) => {

  console.log("REGISTER HIT");

  try {

    const { name, email, password } = req.body;

    console.log(name, email, password);

    const user = new User({
      name,
      email,
      password
    });

    await user.save();

    res.json({ message: "Registration successful" });

  } catch (error) {

    console.log(error);

    res.status(500).json({ message: "Registration failed" });

  }

});


router.post("/login", async (req, res) => {

  console.log("LOGIN HIT");

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login successful", user });

  } catch (error) {

    console.log(error);

    res.status(500).json({ message: "Login failed" });

  }

});

module.exports = router;