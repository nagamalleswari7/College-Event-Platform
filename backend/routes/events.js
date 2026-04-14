const router = require("express").Router();
const Event = require("../models/Event");
const QRCode = require("qrcode");
const auth = require("../middleware/auth");

// CREATE EVENT
router.post("/create", auth, async(req,res)=>{

if(req.user.role !== "organizer"){
return res.status(403).json({message:"Only organizers can create events"});
}

const event = new Event(req.body);

await event.save();

res.json({message:"Event created"});

});

// GET EVENTS
router.get("/", async(req,res)=>{
 const events = await Event.find();
 res.json(events);
});

// REGISTER + GENERATE QR
router.post("/register", async(req,res)=>{
 const {userId,eventId} = req.body;

 const qrData = `${userId}_${eventId}`;

 const qrImage = await QRCode.toDataURL(qrData);

 res.json({qr:qrImage});
});

module.exports = router;