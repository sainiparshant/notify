import searchNearbyPincodes from "../helper/searchNearbyPlaces.js";
import sendSms from "../helper/sendSms.js";
import DriverDetails from "../models/user.model.js";


const findDriver = async(req,res) => {

    const { orderPincode } = req.body;

    if(!orderPincode){
        return res.status(400).json({message: "Pincode is required"});
    }

    try {
        const code = String(orderPincode);
        const codes = await searchNearbyPincodes(code);


        const users = await DriverDetails.find({
            zipCodes: { $in: codes }
        });

        if(users.length === 0){
            return res.json("No user found")
        }

        const phNums = users.map(u => u.phoneNumber);
        
        await sendSms(phNums);

        return res.status(200).json({
            phNums
        });

        
    } catch (error) {
        console.error("Error fetching location:", error);
    }
};

export {
    findDriver
}