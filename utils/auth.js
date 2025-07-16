
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import Client from "../models/Client"; 
import connectionToDatabase from "../lib/mongoose"; // ✅ your DB connection file


// here authentication providers are used google, github, facebook

export const authOptions = {
    providers: [
        GithubProvider({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET,
        }),

        GoogleProvider({
            clientId: process.env.GOOGLE_ID,
            clientSecret: process.env.GOOGLE_SECRET,
        }),
    ],

    callbacks: {
    // This callback is called the first time user logs in
    async signIn({ user }) {
      try {
        await connectionToDatabase(); // connect to MongoDB

        const existingUser = await Client.findOne({ email: user.email });

        if (!existingUser) {
          await Client.create({
            id: user.id,           // provider-specific ID
            name: user.name,
            email: user.email,
            image: user.image,
          });
        }
      } catch (err) {
        console.error("Error saving user to DB:", err);
        return false; // disallow sign-in if error
      }

      return true; // allow sign-in
    },
  },
};