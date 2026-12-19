import { Router } from 'express';
import clienteController from '../controllers/clienteController.js';

const clienteRoutes = Router();

clienteRoutes.get('/', clienteController.selecionar);
clienteRoutes.post('/', clienteController.criar);
clienteRoutes.delete('/:id', clienteController.deletar);
clienteRoutes.put('/:id', clienteController.atualizar);
clienteRoutes.get('/:cpf', clienteController.selecionarCpf);

export default clienteRoutes;