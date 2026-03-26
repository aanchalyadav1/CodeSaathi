const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  language: {
    type: String,
    enum: ['Python', 'C++', 'Java', 'Web Development'],
    required: true
  },
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    required: true
  },
  logicExplanation: {
    type: String,
    required: true
  },
  visualExplanation: {
    type: String, // Could be a URL to an image or diagram
    required: true
  },
  codeExample: {
    type: String,
    required: true
  },
  practiceExercises: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exercise'
  }],
  tags: [String],
  difficulty: {
    type: Number,
    min: 1,
    max: 5
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Lesson', lessonSchema);
