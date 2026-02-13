/*
    instruction: setup the vehicle schema according to the following requirements:
    - plateNumber: (String, required)
    - mechanic: (ObjectId, ref: 'Mechanic', required)
    - appointmentDate: (Date, required)
    - model: (String, required)
    - type: (String)
    - issue: (String)
*/

const mongoose = require("mongoose");
const mechanic = require("./mechanic");

const VehicleSchema = mongoose.Schema({
    plateNumber: {
        type: String,
        require: true,
    },
    mechanic: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Mechanic",
        require: true,
    },
    appointmentDate: {
        type: Date,
        require: true,
    },
    model: {
        type: String,
        require: true,
    },
    type: String,
    issue: String,
});

module.exports = mongoose.model("Vehicle", VehicleSchema);