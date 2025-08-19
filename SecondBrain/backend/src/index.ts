import express from "express"
import { connect } from "http2";
import jwt from 'jsonwebtoken'
import connectDB from "./db";
import cors from 'cors';
import zod from 'zod'
import { sign } from "crypto";
import crypto from "crypto";

import { authMiddleware } from "./middleware";
const {ContentModel} = require('../model/content.js')
const {userModel}= require('../model/users.js')
const {linkModel} = require('../model/link.js')
const Tag = require('../model/tag.js')

const JWT_SECRET = "Shaizan";

const app = express();
app.use(express.json());
app.use(cors());

connectDB();


app.post('/api/v1/signup', async (req, res) => {
    // Define the schema
    const userSchema = zod.object({
        username: zod.string().min(3, "Username must be at least 3 characters long"),
        password: zod.string().min(6, "Password must be at least 6 characters long"),
    });

    // Validate request body
    try {
        const parseResult = userSchema.safeParse(req.body);

        if (!parseResult.success) {
            return res.status(400).json({
                msg: "Invalid credentials"
            });
        }

        const { username, password } = parseResult.data;

        // Check if user already exists
        const existingUser = await userModel.findOne({ username });

        if (existingUser) {
            return res.status(409).json({
                msg: "User already exists"
            });
        }

        // Create new user
        await userModel.create({ username, password });

        res.json({ msg: "User signed up successfully" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Internal server error" });
    }
});

app.post('/api/v1/signin', async (req, res) => {
    const userSchema = zod.object({
        username: zod.string().min(3, "Username must be at least 3 characters long"),
        password: zod.string().min(6, "Password must be at least 6 characters long"),
    });

    const parseResult = userSchema.safeParse(req.body);

    if (!parseResult.success) {
        return res.status(400).json({ msg: "Invalid credentials" });
    }

    const { username, password } = parseResult.data;

    const existingUser = await userModel.findOne({ username });

    if (!existingUser) {
        return res.status(404).json({ msg: "User doesn't exist" });
    }

    if (existingUser.password !== password) {
        return res.status(401).json({ msg: "Invalid password" });
    }

    const token = jwt.sign({ username:username , id:existingUser._id }, JWT_SECRET);
    res.json({ token });
});

app.post('/api/v1/content',authMiddleware,async (req, res) => {


    const link = req.body.link;
    const type = req.body.type;
    
    await ContentModel.create({
        link,
        type,
        //@ts-ignore
        userId: req.userId,
        tags:[]
    })

    res.json({
        msg:"Content added"
    }) 
})

app.get('/api/v1/content', authMiddleware, async(req, res) => {
    //@ts-ignore
    const userId = req.userId;
    const content = await ContentModel.find({
        userId:userId
    }).populate("userId") // only shows username
    res.json({
        content
    })
})

app.delete('/api/v1/content',authMiddleware, async(req, res) => {
    //@ts-ignore
    const userId = req.userId;
    const contentId = req.body.contentId;

    await ContentModel.deleteMany({
        constentId:contentId,
        userId:userId
    })

    res.json({
        msg:"Deleted the content"
    })
})


// POST: Generate share link for user's content
app.post('/api/v1/brain/share', authMiddleware, async (req, res) => {
    //@ts-ignore
    const userId = req.userId;

    try {
        // Generate unique hash for the share link
        const shareHash = crypto.randomBytes(8).toString('hex');

        // Save the link in the DB
        await linkModel.create({
            hash: shareHash,
            userId: userId
        });

        res.json({
            msg: "Share link created",
            shareLink: `${req.protocol}://${req.get("host")}/api/v1/brain/${shareHash}`
        });
    } catch (err)  {
        //@ts-ignore
        res.status(500).json({error:err.message });
    }
});

// GET: Access shared content by share link
app.get('/api/v1/brain/:shareLink', async (req, res) => {
    const shareHash = req.params.shareLink;

    try {
        // Find the link in DB
        const linkDoc = await linkModel.findOne({ hash: shareHash });
        if (!linkDoc) {
            return res.status(404).json({ msg: "Share link not found" });
        }

        // Find content belonging to the user who owns the link
        const sharedContent = await ContentModel.find({ userId: linkDoc.userId })
            .populate("userId", "username");

        res.json({ content: sharedContent });
    } catch{
        res.status(500).json({ msg: "error" });
    }
});



app.listen(3000, () => {
    console.log("Server running at 3000")
})