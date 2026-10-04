const express = require('express')
const router = express.Router()

const home = require('../controllers/get.controllers')
const getReviews = require('../controllers/get.controllers.reviews')
const getReviewById = require('../controllers/get.controllers.reviews.id')
const register = require('../controllers/post.controllers.register')
const login = require('../controllers/post.controllers.login')
const { addAvis, updateAvis, deleteAvis } = require('../controllers/post.controllers')

router.get('/', home)
router.get('/avis', getReviews)
router.get('/avis/:id', getReviewById)
router.post('/register', register)
router.post('/login', login)
router.post('/add/avis', addAvis)
router.put('/avis/:id', updateAvis)
router.delete('/avis/:id', deleteAvis)

module.exports = router
