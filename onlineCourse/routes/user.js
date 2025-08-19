const { Router } = require("express");
const router = Router();
const userMiddleware = require("../middleware/user");
const {User,Course}=require("../db")
// User Routes
router.post('/signup', (req, res) => {
    // Implement user signup logic
    const username=req.body.username;
    const password=req.body.password;

    User.create({
        username:username,
        password:password
    })
    res.json({
        message:"User Created Succefully"
    })
});

router.get('/courses', async(req, res) => {
    // Implement listing all courses logic
    const response=await Course.find({});
    res.json({
        Course:response
    })

});

router.post('/courses/:courseId', userMiddleware, async(req, res) => {
    // Implement course purchase logic
    const courseId=req.params.courseId;
    const username=req.headers.username;
    await User.updateOne({
        username:username
    },{
            "$push":{
                purschaseCourses:courseId
        }
    })
    res.json({
        message:"Purchase complete!"
    })

});

router.get('/purchasedCourses', userMiddleware, async(req, res) => {
    // Implement fetching purchased courses logic
    const user=await User.findOne({
        username:req.headers.username
    })
    const courses=await Course.find({
        _id:{
            "$in":user.purschaseCourses
        }
    })
    res.json({
        courses:courses
    }) 
});

module.exports = router