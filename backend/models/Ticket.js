
const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["OPEN", "IN_PROGRESS", "RESOLVED"],
        default: "OPEN"
    },
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    assignedAgent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },
    reassigned: {
        type: Boolean,
        default: false
    },
    reassignmentCount: {
        type: Number,
        default: 0
    },
    reassignmentHistory: [
        {
            fromAgent: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            },
            toAgent: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            },
            reassignedAt: {
                type: Date,
                default: Date.now
            }
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model("Ticket", ticketSchema);

