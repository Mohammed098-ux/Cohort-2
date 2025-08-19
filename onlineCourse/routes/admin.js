const { Router } = require("express");
const adminMiddleware = require("../middleware/admin");
const router = Router();
const {Admin,Course}=require("../db")
const zod = require('zod');

const schema = zod.object({
    username:zod.string(),
    password: zod.string()
})

const courseSchema = zod.object({
    title: zod.string(),
    description: zod.string(),
    imagelink: zod.string(),
    price: zod.number()
})


// Admin Routes
router.post('/signup', (req, res) => {
    // Implement admin signup logic
    const username=req.body.username
    const password=req.body.password

    const response = schema.safeParse({username,password})
    if(!response.success){
        res.json({
            msg:"Invalid Input"
        })
    }else{
     
         Admin.create({
        username:username,
        password:password
    })
    res.json({
        message:"Admin Created Succefully"
    })

    };
    
});

router.post('/courses', adminMiddleware, async (req, res) => {
    // Implement course creation logic
    const title=req.body.title;
    const description=req.body.description;
    const imageLink=req.body.imageLink;
    const price=req.body.price

    
        const newCourse=await Course.create({
        title:title,
        description:description,
        imageLink:imageLink,
        price:price
    })

    res.json({
        message:"Course created Succefully",courseId:newCourse._id
    })
     
    
});

router.get('/courses', adminMiddleware, async (req, res) => {
    // Implement fetching all courses logic
const response=await Course.find({});
res.json({
    Course:response
})

});

module.exports = router;