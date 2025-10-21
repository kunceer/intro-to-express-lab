const express = require('express')
const validator = require('validator')

  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

    const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];



const app = express();

app.listen(3000,()=>{
    console.log('Listening on port 3000')
})


app.get('/',(req,res)=>{
    res.send('<h1>Home Page</h1>')
})

// 1. task

app.get('/greetings/:name',(req,res)=>{
    const name = req.params.name
    res.send(`<h1>What a delight it is to see you once more, ${name}.`)
})


//2.task
app.get('/roll/:number',(req,res)=>{
    const number = req.params.number
    if(validator.isNumeric(number) && number >= 0) {
        const randomNumber = Math.floor(Math.random() * number)
        res.send(`<h1>You rolled ${randomNumber}.</h1>`)
    }else{
        res.send('<h1>You must specify a number.<h1/>')
    }
    

})

//3. task

app.get('/collectibles/:index',(req,res)=>{
    const index = req.params.index;
    if(index>=0 && index < collectibles.length){
        res.send(`<h1>So, you want the ${collectibles[index].name}? For ${collectibles[index].price}, it can be yours!</h1>`)
    }else{
        res.send('<h1>This item is not yet in stock. Check back soon!</h1>')
    }
})

//4. task

app.get('/shoes',(req,res)=>{
    let filtered = shoes;
    const {'min-price':minPrice, "max-price":maxPrice, type}=req.query
    if(minPrice){
        filtered= filtered.filter(shoe=>shoe.price>=Number(minPrice))
    }
    if(maxPrice){
        filtered= filtered.filter(shoe=>shoe.price <= Number(maxPrice))
    }
    if(type){
        filtered=filtered.filter(shoe=> shoe.type===type)
    }

    const list = filtered.map(shoe =>{
        return `
            <li>${shoe.name}: ${shoe.type} is ${shoe.price}$
        `
    })
    if(filtered.length === 0) {

        res.send('<h1>No shoes like that</h1>')
    }else{
        res.send(`<ul>${list}</ul>`)
    }

    

})