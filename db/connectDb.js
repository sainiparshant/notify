import mongoose from "mongoose";

export function dbConnect(){
    mongoose.connect('mongodb://127.0.0.1:27017/driver')
  .then(() => console.log('Connected!'));
}