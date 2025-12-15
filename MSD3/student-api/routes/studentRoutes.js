const express = require("express");
const router = express.Router();
const Student = require("../models/Student");
const verifyToken = require("../middleware/authMiddleware");


// CREATE student
router.post("/add",verifyToken, async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json({ message: "Student Added", student });
});


// READ students
router.get("/",verifyToken, async (req, res) => {
  const students = await Student.find();
  res.json(students);
});


// UPDATE student
router.put("/:id",verifyToken, async (req, res) => {
  const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});


// DELETE student
router.delete("/:id",verifyToken, async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;