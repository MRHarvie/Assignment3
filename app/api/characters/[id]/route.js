// STEP 2: GET /api/characters/[id]
// Returns a single character based on their MongoDB _id
// This replaces the direct call to rickandmortyapi.com/api/character/[id]

import dbConnect from '@/lib/mongodb'
import Character from '@/models/Character'
import { ObjectId } from 'mongodb'

export async function GET(request, { params }) {
  try {
    // Connect to MongoDB
    await dbConnect()

    // Get the character ID from the URL parameter
    const { id } = params

    // Validate if the ID is a valid MongoDB ObjectId
    if (!ObjectId.isValid(id)) {
      return Response.json(
        { error: 'Invalid character ID' },
        { status: 400 }
      )
    }

    // Find the character by their MongoDB _id
    const character = await Character.findById(id)

    // Return 404 if character not found
    if (!character) {
      return Response.json(
        { error: 'Character not found' },
        { status: 404 }
      )
    }

    // Return the character as JSON
    return Response.json(character, { status: 200 })
  } catch (error) {
    console.error('Error fetching character:', error)
    return Response.json(
      { error: 'Failed to fetch character' },
      { status: 500 }
    )
  }
}
