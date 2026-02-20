// Step 3: Setup the Character page

import Character from '@/components/Character'

// Get individual character data using the ID
async function getCharacter(id) {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`)
  
  if (!res.ok) {
    throw new Error('Failed to fetch character')
  }
  
  return res.json()
}

export default async function CharacterDetail({ params }) {
  //  params.id is coming from the [id] folder name in the URL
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
