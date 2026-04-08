// Step 3: Setup the Character page
// STEP 3: Updated to use backend instead of rickandmortyapi.com

import Character from '@/components/Character'

// Getting individual charactrr data using the ID from MongoDB
async function getCharacter(id) {
  // STEP 3: Changed from external API to Next.js
  const res = await fetch(`http://localhost:3000/api/characters/${id}`, {
    cache: 'no-store'
  })
  
  if (!res.ok) {
    throw new Error('Failed to fetch character')
  }
  
  return res.json()
}

export default async function CharacterDetail({ params }) {
  // NOTETOSELF* params.id comes from the [id] folder name in the URL
  const character = await getCharacter(params.id)

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <Character 
          name={character.name}
          species={character.species}
          image={character.image}
        />
      </div>
    </main>
  )
}
