const express = require('express')
const dotenv = require('dotenv').config()
const cors = require('cors')
const {mongoose} = require('mongoose')

const app = express()

//DB connection
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log('Database Connected'))
.catch(() => console.log('Database not connected', err))

//middleware
app.use(express.json())


//end middleware
app.use('/', require('./routes/authRoutes'))

const port = 8000
app.listen(port, () => console.log(`server is running on port ${port}`))