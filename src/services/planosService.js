import api from './api';

export async function criarPlano(payload) {
  const response = await api.post('/api/planos', {
    nome: payload.nome,
    preco: Number(payload.preco),
    duracaoDias: Number(payload.duracaoDias),
    ativo: payload.ativo
  });

  return response.data;
}
