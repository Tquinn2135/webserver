(async() => {    

    const { pathname } = window.location
    const [ _, searchType, id] = pathname.split('/')


    const url = searchType.toLowerCase() ==='pokemon'
        ? `/api/v1/pokemon/${id}`
        : `/api/v1/random`
        
    
    const request = await fetch(url)
    const data = await request.json()
    

    console.log(data)
    const { name, type } = data

    document. querySelector('h1').textContent = name
    document. querySelector('span').textContent = type

})()