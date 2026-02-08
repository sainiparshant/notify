import axios from 'axios'

const sendSms = async(phoneNumbers) =>{

    if (phoneNumbers.length === 0) {
        console.log("no phone numbers to send sms");
        return;
    }

    const payload = {
    template_id: process.env.MSG91_TEMPLATE_ID,
    short_url: 0,
    recipients: phoneNumbers.map(phone => ({
      mobiles: phone
    }))
  };

  await axios.post("https://control.msg91.com/api/v5/flow", payload,
    {
        headers: {
        accept: "application/json",
        authkey: process.env.MSG91_AUTH_KEY,
        "content-type": "application/json"
      }
    }
  );


}

export default sendSms;