import { Router } from 'express';
import livroController from '../controllers/livroController.js';

const livroRoutes = Router();

livroRoutes.get('/', livroController.selecionar);
livroRoutes.post('/', livroController.criar);
livroRoutes.delete('/:id', livroController.deletar);
livroRoutes.put('/:id', livroController.atualizar);

export default livroRoutes;