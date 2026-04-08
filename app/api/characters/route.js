// STEP 2: GET /api/characters
// Returns all characters from the MongoDB database
// This replaces the direct call to rickandmortyapi.com

import dbConnect from '@/lib/mongodb'
import Character from '@/models/Character'

export async function GET() {
  try {
    // Connect to MongoDB
    await dbConnect()

    // Retrieve all characters from the database
    const characters = await Character.find()

    // Return the characters as JSON
    return Response.json(characters, { status: 200 })
  } catch (error) {
    console.error('Error fetching characters:', error)
    return Response.json(
      { error: 'Failed to fetch characters' },
      { status: 500 }
    )
  }
}
