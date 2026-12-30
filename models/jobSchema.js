
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({

    jobTitle: String,
    companyName: String,
    location: String,
    salary: Number,
    jobType: String,
    description: String,

    

});

module.exports = mongoose.model('Job', jobSchema,'job');
