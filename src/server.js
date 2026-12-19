import 'dotenv/config'
import express from 'express'
import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';
import editoraRoutes from './routes/editoraRoutes.js';
import autorRoutes from './routes/autorRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import livroRoutes from './routes/livroRoutes.js';
import emprestimoRoutes from './routes/emprestimoRoutes.js';

const port = process.env.SERVER_PORT;

const app = express();

app.use(express.json());

//Rotas
app.use('/usuarios', userRoutes);
app.use('/livros', livroRoutes);
app.use('/auth', authRoutes);
app.use('/editora', editoraRoutes);
app.use('/usuarios', userRoutes);
app.use('/autores', autorRoutes);
app.use('/clientes', clienteRoutes);
app.use('/emprestimo', emprestimoRoutes);

app.listen(port, () => {
    console.log("Servidor rodando na porta " + port);
});