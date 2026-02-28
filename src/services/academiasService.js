import api from './api';

export async function listarAcademias() {
  const response = await api.get('/api/academias');
  return response.data;
}

export async function criarAcademia(payload) {
  const response = await api.post('/api/academias', payload);
  return response.data;
}
