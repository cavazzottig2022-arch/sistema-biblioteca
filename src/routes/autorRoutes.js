import { Router } from 'express';
import autorController from '../controllers/autorController.js';

const autorRoutes = Router();

autorRoutes.get('/', autorController.selecionar);
autorRoutes.post('/', autorController.criar);
autorRoutes.delete('/:id', autorController.deletar);
autorRoutes.put('/:id', autorController.atualizar);

export default autorRoutes;