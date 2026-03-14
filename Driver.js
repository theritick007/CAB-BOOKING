const { validationResult } = require('express-validator');
const Ride = require('../models/Ride');
const Driver = require('../models/Driver');

exports.bookRide = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { pickupLocation, dropLocation } = req.body;
  const userId = req.user.id;

  try {
    // Find available driver
    const driver = await Driver.findOne({ status: 'available' });
    if (!driver) {
      return res.status(400).json({ message: 'No available drivers' });
    }

    // Calculate fare (simple simulation)
    const baseFare = 50;
    const rate = 10;
    const distance = Math.floor(Math.random() * 20) + 1; // Random distance 1-20 km
    const fare = baseFare + distance * rate;

    const ride = new Ride({
      userId,
      driverId: driver._id,
      pickupLocation,
      dropLocation,
      fare,
    });

    await ride.save();

    // Update driver status
    driver.status = 'busy';
    await driver.save();

    res.status(201).json({ ride, driver, distance, fare });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getRides = async (req, res) => {
  try {
    const rides = await Ride.find({ userId: req.user.id }).populate('driverId');
    res.json(rides);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.payRide = async (req, res) => {
  const { rideId } = req.body;

  try {
    const ride = await Ride.findById(rideId);
    if (!ride) {
      return res.status(404).json({ message: 'Ride not found' });
    }

    ride.status = 'completed';
    await ride.save();

    // Make driver available again
    const driver = await Driver.findById(ride.driverId);
    driver.status = 'available';
    await driver.save();

    res.json({ message: 'Payment successful', ride });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAllRides = async (req, res) => {
  try {
    const rides = await Ride.find().populate('userId').populate('driverId');
    res.json(rides);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};