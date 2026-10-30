const Donor = require('../models/Donor');

// @desc    Register a new blood donor
// @route   POST /api/donors
// @access  Public
exports.registerDonor = async (req, res) => {
  try {
    const { name, email, phone, bloodGroup, city, age, gender, isAvailable, lastDonationDate, notes } = req.body;

    // Basic validation
    if (!name || !email || !phone || !bloodGroup || !city) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields: name, email, phone, blood group, and city.'
      });
    }

    // Check if phone or email already registered
    const existingDonor = await Donor.findOne({
      $or: [
        { email: email.toLowerCase().trim() },
        { phone: phone.trim() }
      ]
    });

    if (existingDonor) {
      const matchField = existingDonor.email === email.toLowerCase().trim() ? 'email' : 'phone number';
      return res.status(409).json({
        success: false,
        message: `A donor with this ${matchField} is already registered.`
      });
    }

    // Create donor
    const donor = await Donor.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      bloodGroup: bloodGroup.toUpperCase().trim(),
      city: city.trim(),
      age: age ? Number(age) : 25,
      gender: gender || 'Male',
      isAvailable: isAvailable !== undefined ? isAvailable : true,
      lastDonationDate: lastDonationDate ? new Date(lastDonationDate) : null,
      notes: notes ? notes.trim() : ''
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! You have been successfully registered as a life-saving blood donor.',
      data: donor
    });
  } catch (error) {
    console.error('Error registering donor:', error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while registering donor. Please try again later.'
    });
  }
};

// @desc    Get all donors with search & filter
// @route   GET /api/donors
// @access  Public
exports.getAllDonors = async (req, res) => {
  try {
    const { bloodGroup, city, available, search } = req.query;

    const query = {};

    // Filter by specific blood group
    if (bloodGroup && bloodGroup !== 'ALL') {
      query.bloodGroup = bloodGroup.toUpperCase();
    }

    // Filter by city
    if (city && city.trim() !== '') {
      query.city = { $regex: city.trim(), $options: 'i' };
    }

    // Filter by availability
    if (available !== undefined && available !== '') {
      query.isAvailable = available === 'true';
    }

    // Generic search (Name, Phone, or City)
    if (search && search.trim() !== '') {
      const searchRegex = { $regex: search.trim(), $options: 'i' };
      query.$or = [
        { name: searchRegex },
        { city: searchRegex },
        { phone: searchRegex },
        { email: searchRegex }
      ];
    }

    const donors = await Donor.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: donors.length,
      data: donors
    });
  } catch (error) {
    console.error('Error fetching donors:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve donors.'
    });
  }
};

// @desc    Get donor statistics summary
// @route   GET /api/donors/stats
// @access  Public
exports.getDonorStats = async (req, res) => {
  try {
    const totalDonors = await Donor.countDocuments();
    const availableDonors = await Donor.countDocuments({ isAvailable: true });

    // Blood group aggregation
    const bloodGroupCounts = await Donor.aggregate([
      {
        $group: {
          _id: '$bloodGroup',
          count: { $sum: 1 }
        }
      }
    ]);

    const bloodGroupMap = {
      'A+': 0, 'A-': 0,
      'B+': 0, 'B-': 0,
      'AB+': 0, 'AB-': 0,
      'O+': 0, 'O-': 0
    };

    bloodGroupCounts.forEach((item) => {
      if (item._id && bloodGroupMap[item._id] !== undefined) {
        bloodGroupMap[item._id] = item.count;
      }
    });

    // Top cities
    const topCities = await Donor.aggregate([
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalDonors,
        availableDonors,
        bloodGroupMap,
        topCities: topCities.map((c) => ({ city: c._id, count: c.count }))
      }
    });
  } catch (error) {
    console.error('Error computing stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to compute donor statistics.'
    });
  }
};

// @desc    Get single donor details
// @route   GET /api/donors/:id
// @access  Public
exports.getDonorById = async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id);

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor not found.'
      });
    }

    res.status(200).json({
      success: true,
      data: donor
    });
  } catch (error) {
    console.error('Error fetching donor:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve donor.'
    });
  }
};

// @desc    Toggle donor availability status
// @route   PATCH /api/donors/:id/availability
// @access  Public
exports.toggleAvailability = async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id);

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor not found.'
      });
    }

    donor.isAvailable = !donor.isAvailable;
    await donor.save();

    res.status(200).json({
      success: true,
      message: `Donor is now marked as ${donor.isAvailable ? 'Available' : 'Unavailable'}.`,
      data: donor
    });
  } catch (error) {
    console.error('Error updating availability:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update availability.'
    });
  }
};

// @desc    Delete donor registration
// @route   DELETE /api/donors/:id
// @access  Public
exports.deleteDonor = async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id);

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor not found.'
      });
    }

    await donor.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Donor registration deleted successfully.'
    });
  } catch (error) {
    console.error('Error deleting donor:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete donor.'
    });
  }
};

// @desc    Update donor details
// @route   PUT /api/donors/:id
// @access  Public
exports.updateDonor = async (req, res) => {
  try {
    const { name, email, phone, bloodGroup, city, age, gender, isAvailable, lastDonationDate, notes } = req.body;
    const donor = await Donor.findById(req.params.id);

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'Donor not found.'
      });
    }

    if (name) donor.name = name.trim();
    if (email) donor.email = email.toLowerCase().trim();
    if (phone) donor.phone = phone.trim();
    if (bloodGroup) donor.bloodGroup = bloodGroup.toUpperCase().trim();
    if (city) donor.city = city.trim();
    if (age !== undefined) donor.age = Number(age);
    if (gender) donor.gender = gender;
    if (isAvailable !== undefined) donor.isAvailable = Boolean(isAvailable);
    if (lastDonationDate !== undefined) donor.lastDonationDate = lastDonationDate ? new Date(lastDonationDate) : null;
    if (notes !== undefined) donor.notes = notes.trim();

    await donor.save();

    res.status(200).json({
      success: true,
      message: 'Donor details updated successfully.',
      data: donor
    });
  } catch (error) {
    console.error('Error updating donor:', error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    res.status(500).json({
      success: false,
      message: 'Failed to update donor details.'
    });
  }
};

// Realistic initial donors for instant ready-to-test experience
const sampleDonors = [
  {
    name: 'Alexander Wright',
    email: 'alex.wright@lifeline.org',
    phone: '+1-555-0192',
    bloodGroup: 'O-',
    city: 'Boston',
    age: 29,
    gender: 'Male',
    isAvailable: true,
    lastDonationDate: '2025-11-15',
    notes: 'Universal donor. Regular plasma and red cell donor. Available 24/7 for emergency.'
  },
  {
    name: 'Dr. Sarah Jenkins',
    email: 'sarah.jenkins@hospital.org',
    phone: '+1-555-0143',
    bloodGroup: 'O+',
    city: 'New York',
    age: 34,
    gender: 'Female',
    isAvailable: true,
    lastDonationDate: '2026-01-10',
    notes: 'Healthcare professional, verified donor. Free evenings and weekends.'
  },
  {
    name: 'Marcus Chen',
    email: 'marcus.chen@techcare.io',
    phone: '+1-555-0188',
    bloodGroup: 'A+',
    city: 'San Francisco',
    age: 27,
    gender: 'Male',
    isAvailable: true,
    lastDonationDate: '2025-12-05',
    notes: 'Frequent voluntary donor. Healthy runner, non-smoker.'
  },
  {
    name: 'Emily Rodriguez',
    email: 'emily.r@gmail.com',
    phone: '+1-555-0177',
    bloodGroup: 'A-',
    city: 'Chicago',
    age: 31,
    gender: 'Female',
    isAvailable: true,
    lastDonationDate: '2026-02-01',
    notes: 'Rare A- subgroup. Ready to help pediatric and emergency trauma cases.'
  },
  {
    name: 'David Miller',
    email: 'david.miller@stateu.edu',
    phone: '+1-555-0122',
    bloodGroup: 'B+',
    city: 'Houston',
    age: 38,
    gender: 'Male',
    isAvailable: true,
    lastDonationDate: '2025-10-20',
    notes: 'Over 15 lifetime donations. Always happy to assist upon request.'
  },
  {
    name: 'Aisha Patel',
    email: 'aisha.patel@bioresearch.com',
    phone: '+1-555-0164',
    bloodGroup: 'B-',
    city: 'Seattle',
    age: 26,
    gender: 'Female',
    isAvailable: true,
    lastDonationDate: '2025-09-12',
    notes: 'B negative donor. Can travel anywhere within king county.'
  },
  {
    name: 'James Wilson',
    email: 'james.wilson@atlantic.net',
    phone: '+1-555-0131',
    bloodGroup: 'AB+',
    city: 'Miami',
    age: 42,
    gender: 'Male',
    isAvailable: true,
    lastDonationDate: '2026-01-28',
    notes: 'Universal recipient, regular platelet apheresis donor.'
  },
  {
    name: 'Priya Sharma',
    email: 'priya.sharma@communitycare.org',
    phone: '+1-555-0159',
    bloodGroup: 'AB-',
    city: 'Austin',
    age: 25,
    gender: 'Female',
    isAvailable: false,
    lastDonationDate: '2026-03-10',
    notes: 'Rarest blood group (AB-). Currently on resting cooldown, available next month.'
  }
];

// @desc    Seed database with sample donors if empty or reset
// @route   POST /api/donors/seed
// @access  Public
exports.seedDonors = async (req, res) => {
  try {
    const count = await Donor.countDocuments();
    if (count > 0 && !req.query.force) {
      return res.status(200).json({
        success: true,
        message: `Database already contains ${count} donors. Use ?force=true to re-seed.`,
        count
      });
    }

    if (req.query.force) {
      await Donor.deleteMany({});
    }

    const inserted = await Donor.insertMany(sampleDonors);

    res.status(201).json({
      success: true,
      message: `Successfully seeded ${inserted.length} donors.`,
      count: inserted.length,
      data: inserted
    });
  } catch (error) {
    console.error('Error seeding donors:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to seed donors: ' + error.message
    });
  }
};

exports.sampleDonors = sampleDonors;

