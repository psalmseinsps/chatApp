import express from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import User from '../models/user.js'


const router = express.Router();


//@route POST /api/auth/signup
//@desc Register a new user
router.post('/signup', async(req, res) => {

    try {
        //1. Check if user exists with the provided email
        const userExists = await User.findOne({email: req.body.email});
        if (userExists) {
            return res.status(400).send({
                message: 'user already exists',
                success: false
            })
        }
        

        //2. Hash the user password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);
        req.body.password = hashedPassword;

        // 3. create a new user document and save it to the database
        const newUser = new User(req.body);
        await newUser.save();

        // 4. Return Success response
        return res.status(201).send({
            message: "User created Successfully",
            success: true
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message,
            success: false
        })
    }
})

router.post('/login', async (req, res) => {
    // res.send('User Logged in Successfully')
    try {
        // Input validation
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).send({
                message: 'Email and password are required',
                success: false
            })
        }

        // Check if user exists
        const user = await User.findOne({ email }).select("+password")
        // User.findOne({ email }).select("+password")
        if (!user) {
            return res.status(401).send({
                message: 'Invalid email or password',
                success: false
            })
        }

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return res.status(401).send({
                message: 'Invalid email or password',
                success: false
            });
        }

        // Assign a JWT token & return response
        const token = jwt.sign({userId: user._id}, process.env.SECRET_KEY, { expiresIn: '1d'})

        return res.status(200).send({
            message: 'User logged in successfully',
            success: true, 
            token: token
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message,
            success: false
        })
    }
})

export default router;