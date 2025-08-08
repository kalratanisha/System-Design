
// const express = require('express');
// const mongoose = require('mongoose');
// const exphbs = require('express-handlebars');
// const path = require('path');
// const voteRoutes = require('./routes/votes');
// const eventRoutes = require('./routes/events');
// app.use('/api/events', eventRoutes);

// // const dbConfig = require('./dbs');
// // const Vote = require('./models/Vote'); // Ensure this file exists

// const app = express();

// // Connect to MongoDB
// mongoose.connect('mongodb://localhost:27017/voting_db')

//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.error('MongoDB error:', err));

// // Middleware
// app.use(express.urlencoded({ extended: true })); // To parse form data
// app.use(express.json()); // To handle JSON requests
// app.use(express.static(path.join(__dirname, 'public'))); // Static files (e.g., CSS)

// // Set Handlebars
// app.engine('hbs', exphbs.engine({
//   extname: '.hbs',
//   defaultLayout: 'main',  // Default layout for pages
//   layoutsDir: path.join(__dirname, 'views/layouts'), // Layout folder
//   partialsDir: path.join(__dirname, 'views/partials') // Partial folder
// }));
// app.set('view engine', 'hbs');
// app.set('views', path.join(__dirname, 'views')); // Views folder

// // Candidates data
// const candidates = [
//   { id: '1', name: 'AAP' },
//   { id: '2', name: 'BJP' },
//   { id: '3', name: 'INC' },
//   { id: '4', name: 'JDS' }
// ];

// // Routes
// app.get('/', (req, res) => res.render('index')); // Home page route
// app.get('/vote', (req, res) => res.render('vote', { candidates })); // Vote page route

// // Handle voting
// app.post('/submit-vote', async (req, res) => {
//   const { candidate, voter } = req.body;
//   console.log("Candidate:", candidate);
//   console.log("Voter:", voter);

//   try {
//     await Vote.create({ candidate, voter });
//     res.redirect('/results');
//   } catch (err) {
//     console.error('Vote submission failed:', err);
//     res.status(500).send('Vote submission failed');
//   }
// });

// // Display results

// app.get('/results', async (req, res) => {
//   try {
//     // Get vote counts grouped by candidate
//     const votes = await Vote.aggregate([
//       { $group: { _id: '$candidate', count: { $sum: 1 } } }
//     ]);

//     // Map the results and merge them with candidate names
//     const results = candidates.map(c => {
//       const voteData = votes.find(v => v._id === c.id);
//       return {
//         name: c.name,
//         votes: voteData ? voteData.count : 0
//       };
//     });

//     // Render the results page and pass the data
//     res.render('results', { results });
//   } catch (err) {
//     console.error('Error fetching results:', err);
//     res.status(500).send('Internal Server Error');
//   }
// });




// // API Routes for backend (Vote CRUD operations)
// app.use('/api/votes', voteRoutes);

// // Update a vote
// app.put('/api/votes/:id', async (req, res) => {
//   const { id } = req.params;
//   const { candidate, voter } = req.body;
//   try {
//     const updatedVote = await Vote.findByIdAndUpdate(id, { candidate, voter }, { new: true });
//     if (!updatedVote) {
//       return res.status(404).send('Vote not found');
//     }
//     res.json(updatedVote);
//   } catch (err) {
//     console.error('Error updating vote:', err);
//     res.status(500).send('Error updating vote');
//   }
// });

// // Delete a vote
// app.delete('/api/votes/:id', async (req, res) => {
//   const { id } = req.params;
//   try {
//     const deletedVote = await Vote.findByIdAndDelete(id);
//     if (!deletedVote) {
//       return res.status(404).send('Vote not found');
//     }
//     res.json({ message: 'Vote deleted successfully' });
//   } catch (err) {
//     console.error('Error deleting vote:', err);
//     res.status(500).send('Error deleting vote');
//   }
// });
// // const eventRoutes = require('./routes/events');
// // app.use('/api/events', eventRoutes);


// // Start the server
// const PORT = 3003;
// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });


// // const eventRoutes = require('./routes/events');
// // app.use('/api/events', eventRoutes);

const express = require('express');
const mongoose = require('mongoose');
const exphbs = require('express-handlebars');
const path = require('path');

const voteRoutes = require('./routes/votes');
const eventRoutes = require('./routes/events');
const Vote = require('./models/Vote'); // ✅ Needed for vote submission/results

const app = express(); // ✅ This must be declared BEFORE using app.use()

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/voting_db')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Set up Handlebars
app.engine('hbs', exphbs.engine({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views/layouts'),
  partialsDir: path.join(__dirname, 'views/partials')
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Candidate list
const candidates = [
  { id: '1', name: 'AAP' },
  { id: '2', name: 'BJP' },
  { id: '3', name: 'INC' },
  { id: '4', name: 'JDS' }
];



// Routes
app.get('/', (req, res) => res.render('index'));
app.get('/vote', (req, res) => res.render('vote', { candidates }));

// Submit vote
app.post('/submit-vote', async (req, res) => {
  const { candidate, voter } = req.body;
  try {
    await Vote.create({ candidate, voter });
    res.redirect('/results');
  } catch (err) {
    console.error('Vote submission failed:', err);
    res.status(500).send('Vote submission failed');
  }
});

// Show results
app.get('/results', async (req, res) => {
  try {
    const votes = await Vote.aggregate([
      { $group: { _id: '$candidate', count: { $sum: 1 } } }
    ]);
    const results = candidates.map(c => {
      const voteData = votes.find(v => v._id === c.id);
      return {
        name: c.name,
        votes: voteData ? voteData.count : 0
      };
    });
    res.render('results', { results });
  } catch (err) {
    console.error('Error fetching results:', err);
    res.status(500).send('Internal Server Error');
  }
});

// CRUD for votes
app.use('/api/votes', voteRoutes);

// CRUD for events ✅ CORRECT POSITION
app.use('/api/events', eventRoutes);

// Update a vote
app.put('/api/votes/:id', async (req, res) => {
  const { id } = req.params;
  const { candidate, voter } = req.body;
  try {
    const updatedVote = await Vote.findByIdAndUpdate(id, { candidate, voter }, { new: true });
    if (!updatedVote) {
      return res.status(404).send('Vote not found');
    }
    res.json(updatedVote);
  } catch (err) {
    console.error('Error updating vote:', err);
    res.status(500).send('Error updating vote');
  }
});

// Delete a vote
app.delete('/api/votes/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const deletedVote = await Vote.findByIdAndDelete(id);
    if (!deletedVote) {
      return res.status(404).send('Vote not found');
    }
    res.json({ message: 'Vote deleted successfully' });
  } catch (err) {
    console.error('Error deleting vote:', err);
    res.status(500).send('Error deleting vote');
  }
});

// Start the server
const PORT = 3003;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

