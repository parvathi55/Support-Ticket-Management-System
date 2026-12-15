
const express = require("express");
const Ticket = require("../models/Ticket");
const User = require("../models/User");
const { protect, allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// 1. CUSTOMER - CREATE TICKET AND AUTO ASSIGN AGENT
router.post("/create", protect, allowRoles("CUSTOMER"), async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        // Assign new tickets to the main agent account
        const agent = await User.findOne({
            email: "agent@gmail.com",
            role: "AGENT"
        });

        if (!agent) {
            return res.status(400).json({
                message: "Main agent account not found"
            });
        }

        console.log("Auto assigned agent:", agent.email);

        const ticket = await Ticket.create({
            title,
            description,
            customer: req.user.id,
            assignedAgent: agent._id
        });

        res.status(201).json({
            message: "Ticket created and assigned successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 2. CUSTOMER - VIEW OWN TICKETS
router.get("/my-tickets", protect, allowRoles("CUSTOMER"), async (req, res) => {
    try {
        const tickets = await Ticket.find({
            customer: req.user.id
        })
        .populate("assignedAgent", "name email")
        .populate("reassignmentHistory.fromAgent", "name email")
        .populate("reassignmentHistory.toAgent", "name email");

        res.json(tickets);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 3. AGENT - VIEW ASSIGNED TICKETS
router.get("/assigned", protect, allowRoles("AGENT"), async (req, res) => {
    try {
        const tickets = await Ticket.find({
            assignedAgent: req.user.id
        }).populate("customer", "name email");

        res.json(tickets);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 4. AGENT - VIEW AVAILABLE AGENTS
router.get("/agents", protect, allowRoles("AGENT"), async (req, res) => {
    try {
        const agents = await User.find({
            role: "AGENT"
        }).select("name email");

        res.json(agents);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 5. AGENT - UPDATE TICKET STATUS
router.put("/update-status/:id", protect, allowRoles("AGENT"), async (req, res) => {
    try {
        const { status } = req.body;

        if (!["OPEN", "IN_PROGRESS", "RESOLVED"].includes(status)) {
            return res.status(400).json({
                message: "Invalid ticket status"
            });
        }

        const ticket = await Ticket.findOne({
            _id: req.params.id,
            assignedAgent: req.user.id
        });

        if (!ticket) {
            return res.status(404).json({
                message: "Assigned ticket not found"
            });
        }

        ticket.status = status;
        await ticket.save();

        res.json({
            message: "Ticket status updated successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 6. AGENT - REASSIGN TICKET ONLY ONCE
router.put("/reassign/:id", protect, allowRoles("AGENT"), async (req, res) => {
    try {
        const { newAgentId } = req.body;

        if (!newAgentId) {
            return res.status(400).json({
                message: "New agent ID is required"
            });
        }

        const ticket = await Ticket.findOne({
            _id: req.params.id,
            assignedAgent: req.user.id
        });

        if (!ticket) {
            return res.status(404).json({
                message: "Assigned ticket not found"
            });
        }

        if ((ticket.reassignmentCount || 0) >= 1) {
            return res.status(400).json({
                message: "Ticket can only be reassigned once"
            });
        }

        const newAgent = await User.findOne({
            _id: newAgentId,
            role: "AGENT"
        });

        if (!newAgent) {
            return res.status(404).json({
                message: "New agent not found"
            });
        }

        if (newAgent._id.toString() === req.user.id) {
            return res.status(400).json({
                message: "Cannot reassign ticket to yourself"
            });
        }

        ticket.reassignmentHistory.push({
            fromAgent: req.user.id,
            toAgent: newAgent._id,
            reassignedAt: new Date()
        });

        ticket.assignedAgent = newAgent._id;
        ticket.reassigned = true;
        ticket.reassignmentCount = 1;

        await ticket.save();

        res.json({
            message: "Ticket reassigned successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;



