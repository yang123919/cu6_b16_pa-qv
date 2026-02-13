/*
    instruction: setup the controller functions to handle service records
    - getServicesByVehicle - Retrieve all service records for a specific vehicle (use `populate()` to get vehicle details)
    - createService - Create a new service record for a vehicle (ensure no duplicate service records for the same email and vehicle)
*/
const Service = require("../models/service");

exports.getServicesByVehicle = async (req, res) => {
    try {
        const vehicleId = req.query.vehicle;

        if (!vehicleId) {
            return res.status(400).json({ error: "vehicle query is required" });
        }

        const services = await Service.find({ vehicle: vehicleId }).populate("vehicle");
        res.json(services);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createService = async (req, res) => {
    try {
        const { vehicle, customerName, email, phone } = req.body;

        if (!vehicle || !customerName || !email || !phone) {
            return res.status(400).json({ error: "vehicle, customerName, email, phone are required" });
        }

        const exists = await Service.findOne({ vehicle, email });
        if (exists) {
            return res.status(400).json({ error: "This vehicle is already on Service " });
        }

        const newService = await Service.create({
            vehicle,
            customerName,
            email,
            phone,
        });

        res.status(201).json(newService);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
