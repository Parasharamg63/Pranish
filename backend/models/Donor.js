const mongoose = require('mongoose');

const donorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide the donor full name'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [60, 'Name cannot exceed 60 characters']
    },
    email: {
      type: String,
      required: [true, 'Please provide donor email address / Gmail'],
      trim: true,
      lowercase: true,
      match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        'Please provide a valid email address'
      ]
    },
    phone: {
      type: String,
      required: [true, 'Please provide contact phone number'],
      trim: true,
      match: [
        /^[0-9+\s()-]{7,15}$/,
        'Please enter a valid phone number (7-15 digits)'
      ]
    },
    bloodGroup: {
      type: String,
      required: [true, 'Please select your blood group'],
      enum: {
        values: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        message: '{VALUE} is not a valid blood group'
      }
    },
    city: {
      type: String,
      required: [true, 'Please specify your city or district'],
      trim: true,
      maxlength: [50, 'City name cannot exceed 50 characters']
    },
    age: {
      type: Number,
      min: [18, 'Minimum donor age is 18 years'],
      max: [65, 'Maximum donor age is 65 years'],
      default: 25
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other', 'Prefer not to say'],
      default: 'Male'
    },
    isAvailable: {
      type: Boolean,
      default: true
    },
    lastDonationDate: {
      type: Date,
      default: null
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [250, 'Notes cannot exceed 250 characters'],
      default: ''
    }
  },
  {
    timestamps: true
  }
);

// Indexes for fast querying by blood group, city and availability
donorSchema.index({ bloodGroup: 1, city: 1, isAvailable: 1 });
donorSchema.index({ email: 1 });
donorSchema.index({ phone: 1 });

module.exports = mongoose.model('Donor', donorSchema);
