import mongoose from "mongoose";

const driverSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    phoneNumber:{
        type: String,
        required: true
    },
    zipCodes:{
        type: [Number],
        required: true
    }
});

const DriverDetails = mongoose.model("DriverDetails", driverSchema);

export default DriverDetails;