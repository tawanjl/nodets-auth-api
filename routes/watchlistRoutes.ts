import express from 'express'
import { addToWatchlist, removeFromWatchlist, updateWatchlistItem } from '../controllers/watchlistController.ts'
import { authMiddleware } from '../middleware/authMiddleware.ts'


const router = express.Router()

router.use(authMiddleware)

router.post('/', addToWatchlist)

router.put('/:id', updateWatchlistItem)

router.delete('/:id', removeFromWatchlist)


export default router