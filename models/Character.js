// STEP 1: Character Model/Schema
// This defines the structure of a character document in MongoDB

import mongoose from 'mongoose'

// Define the character schema with the three required fields
const characterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  species: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  // Storing the original Rick and Morty API ID to avoid duplicates *OPTIONAL*
  externalId: {
    type: Number,
  },
})

// Create or get the existing Character model for the "characters" collection
const Character = mongoose.models.Character || mongoose.model('Character', characterSchema)

export default Character
