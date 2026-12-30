const job=require('../models/jobSchema')


// get all jobs
exports.getAllJobs=async(req,res)=>{

    try{
        const allJobs=await job.find()
        res.status(200).json({message:"All jobs data fetched",allJobs})
    }
    catch(err){
      res.status(500).json({
        message: "Server error",
        error: err.message
    })

    }
}


//get a Job details from db by job name
exports.getAJob = async (req, res) => {

    try {

        const oneJob = await job.findOne({
            jobTitle: req.params.jobTitle
        });

        res.status(200).json({
            message: "Job data fetched",
            oneJob
        });

    }
    catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server error",
            error: err.message
        });

    }
};


//get job by id

exports.getJob = async (req, res) => {

    try {

        const oneJob = await job.findById(req.params.id)

        res.status(200).json({
            message: "Job data fetched",
            oneJob
        });

    }
    catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server error",
            error: err.message
        });

    }
};


//delete by id
    exports.deleteAJob=async(req,res)=>{

    try{
       

         const oneJob = await job.findByIdAndDelete(req.params.id)
        console.log(oneJob);
        
        res.status(200).json({message:" job data deleted",oneJob})
    }
  
       catch(err) {
    console.log(err)

    res.status(500).json({
        message: "Server error",
        error: err.message
    })
}
    }

// add a job 

exports.addAJob=async(req,res)=>{
    try{
        const addJob = await job.create(req.body)
        
        res.status(200).json({message:" job data inserted",addJob})

    }
    catch(err){
       res.status(500).json({
        message: "Server error",
        error: err.message
    }) 
    }
}
//update value

exports.updateAJob=async(req,res)=>{
    try{
        const updateJob = await job.findByIdAndUpdate(req.params.id,req.body,{new:true})
        
        res.status(200).json({message:" job data updated",updateJob})

    }
    catch(err){
       res.status(500).json({
        message: "Server error",
        error: err.message
    }) 
    }
}