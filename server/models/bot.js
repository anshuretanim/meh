import mongoose from "mongoose";

const botSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        required: true,
    }, 
    name: {
        type: String, 
        required: true, 
        maxlength: 100
    },
    description: {
        type: String,
        default: "", 
        trim: true, 
        maxlength: 500
    },
    avatar:{
        type: String,
        default: "../public/character_1.png"
    },
    instructions: {
        type: String,
        default: "",
        maxlength: 6000
    },
    enabledTools: {
        webSearch: {
            type: Boolean,
            default: true
        },
        browserAutomation: {
            type: Boolean,
            default: false
        },
        apiRequests: {
            type: Boolean,
            default: false
        },
        reportGeneration: {
            type: Boolean,
            default: true
        }
    }
}, {
    timestamps: true
})
botSchema.index({userId: 1, createdAt: -1})



export const Bot = mongoose.model('Bot', botSchema)