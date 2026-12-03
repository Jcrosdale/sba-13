const mongoose = require('mongoose');

// Establish a connection to your MongoDB Atlas database using Mongoose.
const connect = async () => {
    try {
        // Handle successful connections
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Successfully conntected.');
    } catch (err) {
        console.error('Error connecting to database.', err.message);
        process.exit(1);
    }
}

module.exports = connect;
