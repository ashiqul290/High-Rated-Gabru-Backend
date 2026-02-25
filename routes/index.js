const express = require('express')
const api = require('./api')
const auth = require('./auth')
let router = express.Router()
// http://localhost:5100/api/v1/auth/
router.use('/auth',auth)

// http://localhost:5100/api/v1/api
router.use('/api',api)

module.exports = router