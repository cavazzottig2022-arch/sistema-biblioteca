import { Router } from 'express';
import editoraController from '../controllers/editoraController.js';

const editoraRoutes = Router();

editoraRoutes.get('/', editoraController.selecionar);
editoraRoutes.post('/', editoraController.criar);
editoraRoutes.delete('/:id', editoraController.deletar);
editoraRoutes.put('/:id', editoraController.atualizar);

export default editoraRoutes;