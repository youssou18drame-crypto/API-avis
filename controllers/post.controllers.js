const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

// Récupérer tous les avis
const getAvis = async (req, res) => {
  try {
    const reviews = await prisma.review.findMany()
    res.json(reviews)
  } catch (error) {
    console.error("Erreur lors de la récupération :", error)
    res.status(500).json({ error: 'Erreur serveur' })
  }
}


// Ajouter un avis
const addAvis = async (req, res) => {
  try {
    const { title, name, rating, description, date } = req.body

    const score = Number(rating)
    if (!Number.isInteger(score) || score < 1 || score > 5 || typeof description !== 'string' || !description.trim() || description.length > 5000 || (date && Number.isNaN(new Date(date).getTime()))) {
      return res.status(400).json({ error: 'Avis invalide' })
    }
    const newReview = await prisma.review.create({
      data: {
        name: name || title || "Anonyme",
        date: date ? new Date(date) : new Date(),
        rating: score,
        description: description,
        authorized: true
      },
    })

    res.status(201).json({
      success: true,
      review: newReview
    })

  } catch (error) {
    console.error("Erreur lors de l'ajout :", error)
    res.status(500).json({ error: 'Erreur serveur' })
  }
}


// Modifier un avis
const updateAvis = async (req, res) => {
  try {
    const { id } = req.params
    const { description, rating } = req.body

    if (!Number.isSafeInteger(Number(id)) || Number(id) < 1 || (description !== undefined && (typeof description !== 'string' || !description.trim() || description.length > 5000)) || (rating !== undefined && (!Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5))) {
      return res.status(400).json({ error: 'Avis invalide' })
    }
    const updatedReview = await prisma.review.update({
      where: {
        id: Number(id)
      },
      data: {
        description,
        rating: rating !== undefined ? Number(rating) : undefined
      }
    })

    res.json({
      success: true,
      review: updatedReview
    })

  } catch (error) {
    console.error("Erreur lors de la modification :", error)
    res.status(500).json({ error: 'Erreur serveur' })
  }
}


// Supprimer un avis
const deleteAvis = async (req, res) => {
  try {
    const { id } = req.params

    if (!Number.isSafeInteger(Number(id)) || Number(id) < 1) return res.status(400).json({ error: 'Identifiant invalide' })
    await prisma.review.delete({
      where: {
        id: Number(id)
      }
    })

    res.json({
      success: true,
      message: "Avis supprimé avec succès"
    })

  } catch (error) {
    console.error("Erreur lors de la suppression :", error)
    res.status(500).json({ error: 'Erreur serveur' })
  }
}


module.exports = {
  getAvis,
  addAvis,
  updateAvis,
  deleteAvis
}