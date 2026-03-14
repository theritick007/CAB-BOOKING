const { validationResult } = require('express-validator');
const Driver = require('../models/Driver');

exports.registerDriver = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, phone, carNumber } = req.body;

  try {
    const driver = new Driver({
      name,
      phone,
      carNumber,
    });

    await driver.save();
    res.status(201).json(driver);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find();
    res.json(drivers);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};