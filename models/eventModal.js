import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    eventName: {
        type: String,
        required: true,
        trim: true,
    },
    eventDescription: {
        type: String,
        required: true,
        trim: true,
    },
    participants: {
        type: Array,
        default: []
    },
    maxParticipants: {
        type: Number,
        required: true,
    },
    organizerEmail: {
        type: String,
        required: true,
        lowercase: true,
    },
    eventDate: {
        type: Date,
        required: true,
    },
    eventTime: {
        type: String,
        required: true,
    },
    eventLocation: {
        type: String,
        required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("events", eventSchema);