const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    required: true,
    min:18,
    max: 60
  },
  course: {
    type: String,
    required: true,
    trim: true
  },
  subjects: [{type: String}],
  createdAt:{
    type: Date,
    default: Date.now
  }
});
  
module.exports = mongoose.model('Student', studentSchema);