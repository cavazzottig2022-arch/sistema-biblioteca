import { Router } from 'express';
import emprestimoController from '../controllers/emprestimoController.js';

const emprestimoRoutes = Router();

emprestimoRoutes.get('/', emprestimoController.selecionar);
emprestimoRoutes.post('/', emprestimoController.criar);
emprestimoRoutes.delete('/:id', emprestimoController.deletar);
emprestimoRoutes.put('/:id', emprestimoController.atualizar);

export default emprestimoRoutes;