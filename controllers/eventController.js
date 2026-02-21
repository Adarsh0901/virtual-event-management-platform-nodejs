import eventModal from "../models/eventModal.js";
import EventModal from "../models/eventModal.js";
import { sendEmail } from "../services/mail.service.js";
import dotenv from "dotenv";

dotenv.config();

// controller for listing events
export async function listEvent(req, res) {

    const events = await EventModal.find({}).sort({ createdAt: -1 });

    if(!events || events.length === 0) {
        res.status(400).json({
            message: "No Events Found",
        })
        return;
    }

    res.status(200).json({
        message: "Events Found",
        events: events,     
    })
}

// controller for creating event
export async function createEvent(req, res) {
    const isOrganizer = req.isOrganizer;

    if(!isOrganizer) {
        res.status(403).json({
            message: "only organizers can create events"
        })
        return;
    }

    const {eventName, eventDescription, maxParticipants, eventDate, eventTime, eventLocation} = req.body;
    const organizerEmail = req.email;

    if(!eventName || !eventDescription || !maxParticipants || !organizerEmail || !eventDate || !eventTime || !eventLocation) {
        res.status(400).json({
            message: "missing required fields"
        })
        return;
    }

    try {
        const eventObject = eventModal({
            eventName,
            eventDescription,
            maxParticipants,
            organizerEmail,
            eventDate: new Date(eventDate).toISOString(),
            eventTime,
            eventLocation
        });

        await eventObject.save();

        res.status(200).json({
            message: "event created successfully",
        })
    } catch(error) {
        res.status(500).json({
            message: "something went wrong",
            error
        })
    }
}

// controller for updating event
export async function updateEvent(req, res) {
    const isOrganizer = req.isOrganizer;

    if(!isOrganizer) {
        res.status(403).json({
            message: "only organizers can update events"
        })
        return;
    }

    const {id} = req.params;
    const {eventName, eventDescription, maxParticipants, eventDate, eventTime, eventLocation} = req.body;

    try {
        const eventObject = await EventModal.findById(id);

        if(!eventObject) {
            res.status(404).json({
                message: "Event Not Found",
            })
            return;
        }

        if(eventObject.organizerEmail !== req.email) {
            res.status(403).json({
                message: "you are not authorized to update this event"
            })
            return;
        }

        // update only the fields that are provided in the request body
        eventObject.eventName = eventName || eventObject.eventName;
        eventObject.eventDescription = eventDescription || eventObject.eventDescription;
        eventObject.maxParticipants = maxParticipants || eventObject.maxParticipants;
        eventObject.eventDate = eventDate ? new Date(eventDate).toISOString() : eventObject.eventDate;
        eventObject.eventTime = eventTime || eventObject.eventTime;
        eventObject.eventLocation = eventLocation || eventObject.eventLocation;

        await eventObject.save();

        // Notify participants about the event update
        eventObject.participants?.forEach(participantEmail => {
            sendEmail({
                to: participantEmail,
                subject: `Event Update: ${eventObject.eventName}`,
                html: `<p>Dear Participant,</p>
                       <p>The event you registered for, <strong>${eventObject.eventName}</strong>, has been updated. Here are the new details:</p>
                       <ul>
                         <li><strong>Description:</strong> ${eventObject.eventDescription}</li>
                         <li><strong>Date:</strong> ${new Date(eventObject.eventDate).toLocaleDateString()}</li>
                         <li><strong>Time:</strong> ${eventObject.eventTime}</li>
                         <li><strong>Location:</strong> ${eventObject.eventLocation}</li>
                       </ul>
                       <p>Please make sure to note the changes. We look forward to your participation!</p>`
            });
        });

        res.status(200).json({
            message: "event updated successfully",
        })
    } catch(error) {
        console.error("Error updating event:", error);
        res.status(500).json({
            message: "something went wrong",
            error
        })
    }
}

// controller for registering for event
export async function registerEvent(req, res) {
    const {id} = req.params;

    try {
        const eventObject = await EventModal.findById(id);

        if(!eventObject) {
            res.status(404).json({
                message: "Event Not Found",
            })
            return;
        }

        if(eventObject.participants.includes(req.email)) {
            res.status(400).json({
                message: "You have already registered for this event",
            })
            return;
        }

        if(eventObject.participants.length >= eventObject.maxParticipants) {
            res.status(400).json({
                message: "Event has reached maximum participants",
            })
            return;
        }

        eventObject.participants.push(req.email);

        await eventObject.save();

        sendEmail({
            to: req.email,
            subject: `Registration Successful for ${eventObject.eventName}`,
            html: `<p>Dear Participant,</p>
                   <p>You have successfully registered for the event: <strong>${eventObject.eventName}</strong>.</p>
                   <p>Event Details:</p>
                   <ul>
                     <li><strong>Description:</strong> ${eventObject.eventDescription}</li>
                     <li><strong>Date:</strong> ${new Date(eventObject.eventDate).toLocaleDateString()}</li>
                     <li><strong>Time:</strong> ${eventObject.eventTime}</li>
                     <li><strong>Location:</strong> ${eventObject.eventLocation}</li>
                   </ul>
                   <p>Thank you for registering. We look forward to your participation!</p>`
        });

        res.status(200).json({
            message: "Registered for event successfully",
        })
    } catch(error) {
        res.status(500).json({
            message: "something went wrong",
            error
        })
    }
}

// controller for deregistering from event
export async function deregisterEvent(req, res) {
    const {id} = req.params;

    try {
        const eventObject = await EventModal.findById(id);

        if(!eventObject) {
            res.status(404).json({
                message: "Event Not Found",
            })
            return;
        }

        if(!eventObject.participants.includes(req.email)) {
            res.status(400).json({
                message: "You are not registered for this event",
            })
            return;
        }

        eventObject.participants = eventObject.participants.filter(email => email !== req.email);

        await eventObject.save();

        sendEmail({
            to: req.email,
            subject: `Successfully Deregistered from ${eventObject.eventName}`,
            html: `<p>Dear Participant,</p>
                   <p>You have successfully deregistered from the event: <strong>${eventObject.eventName}</strong>.</p>
                   <p>Event Details:</p>
                   <ul>
                     <li><strong>Description:</strong> ${eventObject.eventDescription}</li>
                     <li><strong>Date:</strong> ${new Date(eventObject.eventDate).toLocaleDateString()}</li>
                     <li><strong>Time:</strong> ${eventObject.eventTime}</li>
                     <li><strong>Location:</strong> ${eventObject.eventLocation}</li>
                   </ul>
                   <p>We're sorry to see you go. We hope to see you at future events!</p>`
        });

        res.status(200).json({
            message: "Successfully deregistered from event",
        })
    } catch(error) {
        res.status(500).json({
            message: "something went wrong",
            error
        })
    }
}