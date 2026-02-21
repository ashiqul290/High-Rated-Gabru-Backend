const express = require('express')
const { addBannerController, allBannerController, updateBannerController, deleteBannerController } = require('../../controllers/banner.controller')
const upload = require('../../utils/uploads')
const { isAuthoraize } = require('../../middleware/isAuthoraize')
const { isAdmin } = require('../../middleware/isAdmin')
let banner = express.Router()


// http://localhost:5100/api/v1/api/banner/add-banner
banner.post('/add-banner',isAuthoraize,isAdmin('admin'),upload.single('image'), addBannerController)

// http://localhost:5100/api/v1/api/banner/add-banner
banner.get('/all-banner', allBannerController)

// http://localhost:5100/api/v1/api/banner/update-banner
banner.patch('/update-banner/:id',upload.single('image'),updateBannerController)

// http://localhost:5100/api/v1/api/banner/delete-banner
banner.delete('/delete-banner/:id', deleteBannerController)


module.exports = banner