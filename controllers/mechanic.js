/*
    instruction: setup the mechanic controller with the following functions:
    - getMechanics - Retrieve all mechanics done
    - getMechanic - Retrieve a specific mechanic done
    - AddNewMechanic - Add a new mechanic done
    - updateMechanic - Update a mechanic done
    - deleteMechanic - Delete a mechanic
*/
const Mechanic = require("../models/mechanic");

exports.getMechanics = async (req, res) => {
    try {
        const mechanics = await Mechanic.find();
        res.json(mechanics);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getMechanic = async (req, res) => {
    try {
        const mechanic = await Mechanic.findById(req.params.id);
        if (!mechanic) return res.status(404).json({ error: "Mechanic not found" });

        res.json(mechanic);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.AddNewMechanic = async (req, res) => {
    try {
        const { name, specialization, contact } = req.body;
        if (!name) {
            return res.status(400).json({ error: "name are required" });
        }
        const newMechanic = await Mechanic.create({
            name,
            specialization,
            contact,
        });
        res.status(201).json(newMechanic);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateMechanic = async (req, res) => {
    try {
        const updated = await Mechanic.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!updated) return res.status(404).json({ error: "Mechanic not found" });

        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteMechanic = async (req, res) => {
    try {
        const deleted = await Mechanic.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: "Mechanic not found" });

        res.json({ message: "Mechanic deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
