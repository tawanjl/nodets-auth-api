import express from 'express'
import movieRoutes from './routes/movieRoutes.ts'
import authRoutes from './routes/authRoutes.ts'
import watchlistRoutes from './routes/watchlistRoutes.ts'

const app = express()

const port = 5001

// Body parsing middleware
app.use(express.json())


// GET , POST , PUT , DELETE
// http://localhost:5001/

// AUTH - signin , signup
// MOVIE - get all movies
// USER - profile
// WATCHLIST

// API ROUTES

app.use('/movies', movieRoutes)
app.use('/auth', authRoutes)
app.use('/watchlist', watchlistRoutes)

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
