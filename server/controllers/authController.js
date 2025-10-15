const User = require('../models/user')


const test = (req, res) => {
    res.json('test is working')
}

const registerUser = async (req, res) => {
    try {
        const {name, email, password} = req.body
        // Check if a name was entered
        if(!name) {
            return res.json({
                error: 'name is required'
            })
        }
        //Check if password is ok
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

        const user = await User.create({
            name, email, password
        })

        return res.json(user)
    } catch (error) {
        console.log(error)
    }
}


module.exports = {
    test, 
    registerUser
}