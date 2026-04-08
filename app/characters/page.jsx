// Step 2: Setup the Characters Page
// Fetching and displaying data
// STEP 3: Updated to use backend instead of rickandmortyapi.com

import Link from 'next/link'

// Get all characters from API
async function getCharacters() {
  // STEP 3: Changed from external API to internal next.js
  const res = await fetch('http://localhost:3000/api/characters', {
    cache: 'no-store' 
  })
  
  if (!res.ok) {
    throw new Error('Failed to fetch characters')
  }
  
  return res.json()
}

export default async function CharactersPage() {
  // STEP 3: Updated to work with API response
  const characters = await getCharacters()

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Rick and Morty Characters
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {characters.map((character) => (
            // STEP 3: Updated to use MongoDB _id instead of external API's numeric id
            <Link 
              key={character._id}
              href={`/characters/${character._id}`}
              className="p-4 border rounded hover:bg-gray-100"
            >
              <h2 className="text-xl font-semibold">{character.name}</h2>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
