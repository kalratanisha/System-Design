// const mongoose = require('mongoose');

// // Define the Vote schema
// const voteSchema = new mongoose.Schema({
//     candidate: String,
//     voter: String,
//     timestamp: { type: Date, default: Date.now }
// });

// const Vote = mongoose.model('Vote', voteSchema);

// // Controller methods
// exports.getAllVotes = (req, res) => {
//     Vote.find()
//         .then(votes => res.json(votes))
//         .catch(err => res.status(500).json({ error: err.message }));
// };

// exports.getVoteById = (req, res) => {
//     Vote.findById(req.params.id)
//         .then(vote => res.json(vote))
//         .catch(err => res.status(500).json({ error: err.message }));
// };

// exports.createVote = (req, res) => {
//     const newVote = new Vote(req.body);
//     newVote.save()
//         .then(vote => res.json(vote))
//         .catch(err => res.status(500).json({ error: err.message }));
// };

// exports.updateVote = (req, res) => {
//     Vote.findByIdAndUpdate(req.params.id, req.body, { new: true })
//         .then(vote => res.json(vote))
//         .catch(err => res.status(500).json({ error: err.message }));
// };

// exports.deleteVote = (req, res) => {
//     Vote.findByIdAndDelete(req.params.id)
//         .then(() => res.json({ message: 'Vote deleted' }))
//         .catch(err => res.status(500).json({ error: err.message }));
// };






const mongoose = require('mongoose');

// Define the Vote schema
const voteSchema = new mongoose.Schema({
    candidate: { type: String, required: true },
    voter: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
});

const Vote = mongoose.model('Vote', voteSchema);

// Controller methods

// Get all votes
exports.getAllVotes = (req, res) => {
    Vote.find()
        .then(votes => res.json(votes))
        .catch(err => res.status(500).json({ error: 'Failed to retrieve votes', details: err.message }));
};

// Get vote by ID
exports.getVoteById = (req, res) => {
    const { id } = req.params;
    Vote.findById(id)
        .then(vote => {
            if (!vote) {
                return res.status(404).json({ message: 'Vote not found' });
            }
            res.json(vote);
        })
        .catch(err => res.status(500).json({ error: 'Failed to retrieve vote', details: err.message }));
};

// Create a new vote
exports.createVote = (req, res) => {
    const { candidate, voter } = req.body;

    // Check if both fields are provided
    if (!candidate || !voter) {
        return res.status(400).json({ error: 'Both candidate and voter are required' });
    }

    const newVote = new Vote({ candidate, voter });

    newVote.save()
        .then(vote => res.status(201).json(vote))
        .catch(err => res.status(500).json({ error: 'Failed to create vote', details: err.message }));
};

// Update an existing vote
exports.updateVote = (req, res) => {
    const { id } = req.params;
    const { candidate, voter } = req.body;

    // Check if both fields are provided
    if (!candidate || !voter) {
        return res.status(400).json({ error: 'Both candidate and voter are required' });
    }

    Vote.findByIdAndUpdate(id, { candidate, voter }, { new: true })
        .then(vote => {
            if (!vote) {
                return res.status(404).json({ message: 'Vote not found' });
            }
            res.json(vote);
        })
        .catch(err => res.status(500).json({ error: 'Failed to update vote', details: err.message }));
};

// Delete a vote
exports.deleteVote = (req, res) => {
    const { id } = req.params;
    
    Vote.findByIdAndDelete(id)
        .then(vote => {
            if (!vote) {
                return res.status(404).json({ message: 'Vote not found' });
            }
            res.json({ message: 'Vote deleted successfully' });
        })
        .catch(err => res.status(500).json({ error: 'Failed to delete vote', details: err.message }));
};
