import { Router } from 'express';
import editoraController from '../controllers/editoraController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const editoraRoutes = Router();

editoraRoutes.get('/', authMiddleware, userController.selecionar);
editoraRoutes.post('/', userController.criar);
editoraRoutes.delete('/:id', userController.deletar);
editoraRoutes.put('/:id', userController.atualizar);

export default editoraRoutes;