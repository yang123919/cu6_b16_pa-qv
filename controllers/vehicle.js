/*
    Instruction: setup the vehicle controller with the following functions:
    - getVehicles - Retrieve all vehicles (use `populate()` to get mechanic details) done
    - getVehicle - Retrieve a specific vehicle (use `populate()` to get mechanic details) done
    - AddNewVehicle - Add a new vehicle
    - updateVehicle - Update a vehicle
    - deleteVehicle - Delete a vehicle
*/

const Vehicle = require("../models/vehicle");

exports.getVehicles = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;

        const filter = {
            ...(req.query.type && { type: req.query.type }),
            ...(req.query.model && { model: req.query.model }),
            ...(req.query.mechanic && { mechanic: req.query.mechanic }),
        };

        const sortField = req.query.sort || "appointmentDate";
        const order = (req.query.order || "asc").toLowerCase();

        const sortOrders = order === "desc" ? -1 : 1;

        const sort = { [sortField]: sortOrders };

        const vehicles = await Vehicle.find(filter)
            .populate("mechanic")
            .sort(sort)
            .skip((page - 1) * limit)
            .limit(limit);

        const total = await Vehicle.countDocuments(filter);

        res.json({
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            vehicles,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id).populate("mechanic");
        if (!vehicle) return res.status(404).json({ error: "Vehicle not found" });

        res.json(vehicle);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.AddNewVehicle = async (req, res) => {
    try {
        const { plateNumber, mechanic, appointmentDate, model, type, issue } = req.body;

        if (!plateNumber || !mechanic || !appointmentDate || !model) {
            return res.status(400).json({ error: "All fields required" });
        }

        const newVehicle = await Vehicle.create({
            plateNumber,
            mechanic,
            appointmentDate,
            model,
            type,
            issue,
        });

        res.status(201).json(newVehicle);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateVehicle = async (req, res) => {
    try {
        const updated = await Vehicle.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!updated) return res.status(404).json({ error: "Vehicle not found" });

        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteVehicle = async (req, res) => {
    try {
        const deleted = await Vehicle.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: "Vehicle not found" });

        res.json({ message: "Vehicle deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
