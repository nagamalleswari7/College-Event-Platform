const router = require("express").Router();
const Attendance = require("../models/Attendance");

router.post("/scan", async(req,res)=>{

const {userId,eventId} = req.body;

const record = new Attendance({
userId,
eventId,
time:new Date()
});

await record.save();

res.json({message:"Attendance marked"});

});

module.exports = router;