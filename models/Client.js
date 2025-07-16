import mongoose from "mongoose";


const clientSchema = new mongoose.Schema({
    name : {type: String, required : true},
    email : {type: String, required : true},
    image: {type: String}
});

const Client = mongoose.models.Client || mongoose.model("Client" , clientSchema)

export default Client;