import { useState } from 'react';
import { useCriarPlano } from '../../hooks/useCriarPlano';
import './style-planos.css';

export default function CriarPlano() {

    const { submit, loading, error } = useCriarPlano();

    const [formPlano, setFormPlano] = useState({
        nome: '',
        preco: '',
        duracaoDias: '',
        ativo: true
    });

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await submit(formPlano);

            alert('Plano criado com sucesso!');
            setFormPlano({
                nome: '',
                preco: '',
                duracaoDias: '',
                ativo: true
            });
        } catch (err) {
            console.error(err);
            alert('Erro ao criar plano');
        }
    }

    return (
        <div className="planos-container">
            <h1>Criar Plano</h1>

            <form className="planos-form" onSubmit={handleSubmit}>
                <label>
                    Nome do Plano
                    <input
                        type="text"
                        value={formPlano.nome}
                        onChange={e =>
                            setFormPlano({ ...formPlano, nome: e.target.value })
                        }
                        required
                    />
                </label>

                <label>
                    Preço (R$)
                    <input
                        type="number"
                        step="0.01"
                        value={formPlano.preco}
                        onChange={e =>
                            setFormPlano({ ...formPlano, preco: e.target.value })
                        }
                        required
                    />
                </label>

                <label>
                    Duração (dias)
                    <input
                        type="number"
                        value={formPlano.duracaoDias}
                        onChange={e =>
                            setFormPlano({ ...formPlano, duracaoDias: e.target.value })
                        }
                        required
                    />
                </label>

                <label className="checkbox">
                    <input
                        type="checkbox"
                        checked={formPlano.ativo}
                        onChange={() =>
                            setFormPlano({ ...formPlano, ativo: !formPlano.ativo })
                        }
                    />
                    Plano ativo
                </label>

                <button type="submit">Salvar Plano</button>
            </form>
        </div>
    );
}
