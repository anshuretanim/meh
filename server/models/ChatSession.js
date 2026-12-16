import mongoose from "mongoose";

const toolCallSchema = new mongoose.Schema({
    toolName: {
        type: String,
        required: true
    },
    summary: {
        type: String,
        default: "",
        maxlength: 1000
    } 
}, {_id: false})

const chatMessageSchema = new mongoose.Schema({
    role: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required:true
    },
    toolCalls: {
        type: [],
        defaut: []
    },
    generatedFile: {
        type: [{
            fileId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "FileRecord"
            },
            name: String,
            size: Number
        }],
        default: []
    }, timestamps: {type: Data, default: Date.now}
}, {_id: true})

const chatSessionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    botId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Bot",        
        default: null
    },
    messages: {
        type: [],
        default: []
    }
}, {
    timestamps: true
})

chatSessionSchema.index({
    userId: 1,
    botId: 1,
    updatedAt: -1
});

export const ChatSession = mongoose.model('ChatSession', chatSessionSchema)