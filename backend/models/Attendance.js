const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({

userId:String,
eventId:String,
time:Date

});

module.exports = mongoose.model("Attendance",attendanceSchema);