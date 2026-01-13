const User = require('../models/user')
const { hashPassword, comparePassword } = require('../helpers/auth')
const jwt = require('jsonwebtoken')


const test = (req, res) => {
    res.json('test is working')
}

//Register Endpoint
const registerUser = async (req, res) => {
    try {
        const {name, email, password} = req.body
        // Check if a name was entered
        if(!name) {
            return res.json({
                error: 'name is required'
            })
        }
        //Check if password is entered
        if(!password) {
            return res.json({
                error: 'Password required.'
            })
        }
        //Check if password length is ok
        if(password.length < 6) {
            return res.json({
                error: 'Password requires 6 or more characters.'
            })
        }
        //Check email
        const exist = await User.findOne({email})
        if(exist) {
            return res.json({
                error: 'An account with this email already exists. try login?'
            })
        }

        const hashedPassword = await hashPassword(password)
        //Create a user in the database
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        })

        return res.json(user)
    } catch (error) {
        res.json({ error: 'Server error'})
    }
}

        //Login Endpoint
        const loginUser = async (req, res) => {

        try {
        const {email, password} = req.body
        
        //Check if user exists
        const user = await User.findOne({email})
        if (!user) {
            return res.json({
                error: 'No users found with the entered email address, register a new account?'
            })
        }

        //Check if passwords match
        const match = await comparePassword(password, user.password)

        if (match) {
            jwt.sign({email: user.email, id: user._id, name: user.name}, process.env.JWT_SECRET, {}, (err, token) => {
                if(err) throw err
                res.cookie('token', token).json(user)
            })
        } else {
            return res.json({error: 'Invalid email or password.'})
        }

        } catch (error) {
            res.json({ error: 'Server error'})
        }
}

const getProfile =(req, res) => {
    const {token} = req.cookies
    if(token) {
        jwt.verify(token, process.env.JWT_SECRET, {}, (err, user) => {
            if(err) throw err
            res.json(user)
        })
    } else {
        res.json(null)
    }
}

module.exports = {
    test, 
    registerUser,
    loginUser,
    getProfile,
}