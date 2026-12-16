import mongoose from "mongoose";

const executionLogSchema = new mongoose.Schema({
    timestamp: {
        type: Date,
        defalt: Date.now
    },
    type: {
        type: String,
        required: true
    },
    toolName: {
        type: String,
        default: ""
    },
    message: {
        type: String,
        required: true,
        maxlength: 1000
    },
    details: {
        type: String,
        default: "",
        maxlength: 4000
    }
}, 
{_id: false});

const browserActivitySchema = new mongoose.Schema({
    timestamp: {type: Date, default: Date.now},
    action: {type: String, required: true},
    url: { type: String, default:"" }
}, {_id: false})

const fileRefSchema = new mongoose.Schema({
    fileId: {type: Date, ref:"FileRecorc", required: true},
    name: {type: String, required: true},
    format: { type: String, default:"" }, 
    url: { type: String, default:"" }
}, {_id: false})

const taskSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 200
    },
    botId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Bot",        
        default: null
    },
    description: {
        type: String,
        default: "",
        maxlength: 8000
    },
    status: {
        type: String,
        default: "pending",
    },
    executionLogs: {
        type: [executionLogSchema],
        default: []
    },
    browserActivity: {
        type: [browserActivitySchema],
        default: []
    },
    finalResults: {
        type: Stirng,
        default: ""
    },
    generatedFiles: {
        type: [fileRefSchema],
        default: ""
    },
    error: {
        type: String,
        default: ""
    },
    startedAt: {
        type: Date,
        default: null
    },
    completedAt:{
        type: Date,
        default: null
    },
    durationMs: {
        type: number,
        default: 0
    }
}, {
    timestamps: true
})
taskSchema.index({userId: 1, createdAt: -1})


export const Task = mongoose.model('Task', taskSchema)
