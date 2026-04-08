// STEP 2: POST /api/add
// Accepts JSON data representing a character and adds it to the MongoDB database
// Test with Postman using:
// URL: POST http://localhost:3000/api/add
// Body (JSON): { "name": "Rick", "species": "Human", "image": "url" }

import dbConnect from '@/lib/mongodb'
import Character from '@/models/Character'

export async function POST(request) {
  try {
    // Connect to MongoDB
    await dbConnect()

    // Parse the JSON body from the request
    const body = await request.json()

    // Validate that all required fields are present
    if (!body.name || !body.species || !body.image) {
      return Response.json(
        { error: 'Missing required fields: name, species, image' },
        { status: 400 }
      )
    }

    // Create a new character document
    const character = new Character({
      name: body.name,
      species: body.species,
      image: body.image,
      externalId: body.externalId || null,
    })

    // Save the character to the database
    await character.save()

    // Return the saved character with 201 Created status
    return Response.json(character, { status: 201 })
  } catch (error) {
    console.error('Error adding character:', error)
    return Response.json(
      { error: 'Failed to add character' },
      { status: 500 }
    )
  }
}
