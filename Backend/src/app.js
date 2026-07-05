// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const dotenv = require('dotenv');

// dotenv.config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// mongoose.connect(process.env.MONGO_URI)
// .then(() => console.log('MongoDB Connected'))
// .catch(err => console.log(err));

// app.use('/api', require('./routes/authRoutes'));
// app.use('/api/tasks', require('./routes/taskRoutes'));

// const PORT =  5000;

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

dotenv.config();
const app = express();
connectDB();

app.use(cors()); //middleware to enable CORS
app.use(express.json());  //middleware to parse JSON bodies


app.use('/api', authRoutes);
app.use('/api/tasks', taskRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});