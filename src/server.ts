import express from 'express'
import { configDotenv } from 'dotenv';
configDotenv();

const PORT = process.env.PORT;

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
    res.send("Hola")
})

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`)
})