
const path = require('path')
const express = require('express')
const app = express()
const port = 3000
const root = path.join(__dirname, 'public')


const pokemon = [
    { id: 1, name: 'Bulbasaur', type: 'Grass' },
    { id: 2, name: 'Ivysaur', type: 'Grass' },
    { id: 3, name: 'Venusaur', type: 'Grass' },
    { id: 4, name: 'Charmander', type: 'Fire' },
    { id: 5, name: 'Charmeleon', type: 'Fire' },
    { id: 6, name: 'Charizard', type: 'Fire' },
    { id: 7, name: 'Squirtle', type: 'Water' },
    { id: 8, name: 'Wartortle', type: 'Water' },
    { id: 9, name: 'Blastoise', type: 'Water' },
]
//ensure express 
app.use(express.json())
//let express use our static (public) folder
app.use(express.static('public'))


//root endpoint
app.get('/', (_, response) => {
   
    response.sendFile(`index.html`)
})

app.get('/pokemon/:id', (request, response) => {
   const { id } = request.params

   const found = pokemon.find(p => p.id.toString() === id)
   if (found) response.send(found)
    else response.status(404).send({message: `could not find pokemon with id:${id}`})

   //response.sendFile('index.html', { root })
})


app.get('/test', (_, response) => {
    response.send('hello from test route')
})

app.get('/api/v1/random', (_, response) => {
    const randomNumber = Math.floor(Math.random() * pokemon.length)
    response.send({ randomNumber })
})

app.get('/api/v1/pokemon/:id', (request, response) => {
    const { id } = request.params
    const found = pokemon.find(p => p.id.toString() === id)
    if (found) response.send(found)
    else response.send({ error: { message: `Could not find pokemon with id: ${id}` }})
})

app.get(`/api/v1/pokemon/type/:type`), (request, response) => {
    const { type } = request.params

    const matching = pokemon.filter(p.type.toLowerCase() === type.toLowerCase())
    
    if (matching.length === 0){
        response.status(404).send({ message: `no pokemon of type ${type}`})
        return
    }

    
    const randomNumber = Math.floor(Math.random() * pokemon.length)
    response.send(matching[ randomNumber ])
}

app.post('/api/v1/add', (request, response) => {
    const { id, name, type } = request.body

    pokemon.push ({ id, name, type })
    response.send ({ message: 'Added' })
})


app.listen(port, () => console.log(`Listening on port:${port}`))

