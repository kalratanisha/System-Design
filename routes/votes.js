// const express = require('express');
// const router = express.Router();
// const voteController = require('../controllers/voteController');

// // GET APIs
// router.get('/', voteController.getAllVotes);
// router.get('/:id', voteController.getVoteById);

// // POST APIs
// router.post('/', voteController.createVote);
// router.post('/:id', voteController.updateVote);

// // DELETE APIs
// router.delete('/:id/delete', voteController.deleteVote);

// module.exports = router;


const express = require('express');
const router = express.Router();
const voteController = require('../controllers/voteController');

// GET APIs
router.get('/', voteController.getAllVotes);
router.get('/:id', voteController.getVoteById);

// POST API (Create a new vote)
router.post('/', voteController.createVote);

// PUT API (Update an existing vote)
router.put('/:id', voteController.updateVote);  // Change POST to PUT for updating

// DELETE API (Delete a vote)
router.delete('/:id', voteController.deleteVote); // Adjusted to delete directly by ID

module.exports = router;
