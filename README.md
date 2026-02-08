# Backend Assignment – Nearby Driver Matching & SMS

## Description
Node.js backend that finds nearby drivers based on an order pincode and sends SMS notifications to all matched drivers.

## Flow
Input `{ "orderPincode": 123456 }` → Find nearby pincodes → Match users → Send SMS to matched users

## Tech Stack
Node.js, Express, MongoDB (local), Mongoose, Axios, MSG91 Flow API

## Schema
```js
{
  name: String,
  phoneNumber: String,
  zipCodes: [String]
}


envs
MSG91_AUTH_KEY=your_auth_key_here
MSG91_TEMPLATE_ID=your_template_id_here


Run cmds
npm install
npm run dev

