
import express from "express";
import { readFileSync } from "fs"
import admin from "firebase-admin"

const serviceAccount = JSON.parse( readFileSync("./serviceAccount.json"))
const app = express();
app.use(express.json());

admin.initializeApp({credential: admin.credential.cert(serviceAccount)})

const productCollection = db.collection("products")
const db = admin.firestore()

app.listen(3000, () => { console.log("Server is running on port 3000");}); // running server

 ///////////////////////////////////////////

app.post("/products", async (req, res) => {
    const product = req.body //all data from body 
    const { name, price, description } = req.body  // selective data from body
    const newProduct = await db.collection("products").add(product)
    res.status(201).send(`Product Created with id ${newProduct.id}`) // send unique id 
})

app.get("/products", async (req, res) => { 
    const snapshot = await productCollection.get()
    const products = []
    snapshot.forEach(doc => {
        products.push(doc.data())
    })
    res.status(200).send(products)
})

app.get("/products/:id", async (req, res) => {
    const product = await productCollection.doc(req.params.id).get() //url
    res.status(200).send(product.data())
})

app.put("/products/:id", async (req, res) => {
    const product = req.body
    await productCollection.doc(req.params.id).update(product)
    res.status(200).send("Product Updated")

})

app.delete("/products/:id", async (req, res) => {
    await productCollection.doc(req.params.id).delete()
    res.status(200).send("Product Deleted")
})

////////////////////////////////////////////////////

app.post("/category", async (req, res) => { 
    const product = req.body
    const { CatName, CatDescription } = req.body

    const newProduct = await db.collection("products").add(product)
    res.status(201).send(`Product Created with id ${newProduct.id}`)
})

app.get("/category", async (req, res) => {
    const snapshot = await productCollection.get()
    const products = []
    snapshot.forEach(doc => {
        products.push(doc.data())
    })
    res.status(200).send(products)
})

app.get("/category/:id", async (req, res) => { 
    const product = await productCollection.doc(req.params.id).get() 
    res.status(200).send(product.data())
})


app.put("/category/:id", async (req, res) => { 
    const product = req.body
    await productCollection.doc(req.params.id).update(product)
    res.status(200).send("Product Updated")

})

app.delete("/category/:id", async (req, res) => {
    await productCollection.doc(req.params.id).delete()
    res.status(200).send("Product Deleted")
})
