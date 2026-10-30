const express = require('express');
const router = express.Router();
const {
  registerDonor,
  getAllDonors,
  getDonorStats,
  getDonorById,
  toggleAvailability,
  deleteDonor,
  updateDonor,
  seedDonors
} = require('../controllers/donorController');

// Stats route (defined before :id to prevent collision)
router.get('/stats', getDonorStats);

// Seed route
router.post('/seed', seedDonors);

// Main collection routes
router.route('/')
  .get(getAllDonors)
  .post(registerDonor);

// Item specific routes
router.route('/:id')
  .get(getDonorById)
  .put(updateDonor)
  .delete(deleteDonor);

// Availability toggle route
router.patch('/:id/availability', toggleAvailability);

module.exports = router;
