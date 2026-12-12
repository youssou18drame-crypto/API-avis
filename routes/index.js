const express = require('express')
const router = express.Router()

const home = require('../controllers/get.controllers')
const getReviews = require('../controllers/get.controllers.reviews')
const getReviewById = require('../controllers/get.controllers.reviews.id')
const register = require('../controllers/post.controllers.register')
const login = require('../controllers/post.controllers.login')
const { addAvis, updateAvis, deleteAvis } = require('../controllers/post.controllers')

const jwt = require('jsonwebtoken')
const prisma = require('../lib/prisma')

async function requireAdmin(req, res, next) {
  const match = /^Bearer (\S+)$/i.exec(req.headers.authorization || '')
  if (!match) return res.status(401).json({ error: 'Authentification requise' })
  let payload
  try {
    payload = jwt.verify(match[1], process.env.JWT_SECRET, { algorithms: ['HS256'] })
    if (!Number.isSafeInteger(payload.sub)) throw new Error('Invalid subject')
  } catch {
    return res.status(401).json({ error: 'Session invalide ou expirée' })
  }
  try {
    const user = await prisma.user.findUnique({ where: { id: payload.sub }, select: { email: true } })
    const admin = process.env.ADMIN_EMAIL
    if (!admin || !user || user.email !== admin) return res.status(403).json({ error: 'Accès administrateur requis' })
    return next()
  } catch {
    return res.status(500).json({ error: 'Erreur serveur' })
  }
}

router.get('/', home)
router.get('/avis', getReviews)
router.get('/avis/:id', getReviewById)
router.post('/register', register)
router.post('/login', login)
router.get('/admin/session', requireAdmin, (req, res) => res.json({ admin: true }))
router.post('/add/avis', requireAdmin, addAvis)
router.put('/avis/:id', requireAdmin, updateAvis)
router.delete('/avis/:id', requireAdmin, deleteAvis)

module.exports = router
