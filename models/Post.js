import mongoose from "mongoose";


const postSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true }, // NOT boolean
  title: {type: String, required: true},
  desc: {type: String},
  userEmail: { type: String, required: true },     // from Client
  catSlug: { type: String, required: true },       // from Category
});

const Post = mongoose.models.Post || mongoose.model("Post" , postSchema)

export default Post;