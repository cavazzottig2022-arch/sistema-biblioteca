import 'dotenv/config'
import express from 'express'
import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';
import livroRoutes from './routes/livroRoutes.js';

const port = process.env.SERVER_PORT;

const app = express();

app.use(express.json());

//Rotas
app.use('/usuarios', userRoutes);
app.use('/livros', livroRoutes);
app.use('/auth', authRoutes);

app.listen(port, () => {
    console.log("Servidor rodando na porta " + port);
});