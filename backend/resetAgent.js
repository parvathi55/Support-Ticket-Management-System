const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

async function resetAgent() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const hashedPassword = await bcrypt.hash("Agent@12345", 10);

        const agent = await User.findOneAndUpdate(
            { email: "agent@gmail.com", role: "AGENT" },
            { password: hashedPassword },
            { new: true }
        );

        if (agent) {
            console.log("Agent password reset successfully");
        } else {
            console.log("Agent account not found");
        }
    } catch (error) {
        console.log(error.message);
    } finally {
        await mongoose.disconnect();
    }
}

resetAgent();