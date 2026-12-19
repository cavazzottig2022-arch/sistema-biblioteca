import { Router } from 'express';
import editoraController from '../controllers/editoraController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const editoraRoutes = Router();

editoraRoutes.get('/', authMiddleware, editoraController.selecionar);
editoraRoutes.post('/', editoraController.criar);
editoraRoutes.delete('/:id', editoraController.deletar);
editoraRoutes.put('/:id', editoraController.atualizar);

export default editoraRoutes;