import postalcodes from "postalcodes-india"

const searchNearbyPincodes = (orderPincode, radius = 5) =>{

    const info = postalcodes.find(orderPincode);

    const { latitude, longitude } = info;

    const nearby = postalcodes.findByRadius(latitude,longitude,radius);
    
    return nearby.map(item => Number(item.postalCode));
}

export default searchNearbyPincodes;