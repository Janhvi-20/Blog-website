import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    desc : {type: String, required : true},
    useremail : {type: String, required : true},
    postSlug: {type: String},
    date: { type: Date, default: Date.now }
});

const comment = mongoose.models.comment || mongoose.model("comment" , commentSchema)

export default comment;