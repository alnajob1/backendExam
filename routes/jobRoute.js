const express=require('express')

const jobRoute=express.Router()
const jobController=require('../controller/jobController')


jobRoute.get('/allJobs',jobController.getAllJobs)
jobRoute.get('/jobs/:jobTitle',jobController.getAJob)
jobRoute.get('/job/:id',jobController.getJob)
jobRoute.delete('/job/:id',jobController.deleteAJob)
jobRoute.post('/jobs',jobController.addAJob)
jobRoute.put('/jobs/:id',jobController.updateAJob)
module.exports=jobRoute