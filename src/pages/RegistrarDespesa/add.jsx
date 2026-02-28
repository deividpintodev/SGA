import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import api from '../../services/api'


function CadastrarDespesa() {
    useEffect(() => {
        loadCategorias();
    }, []);

    const [formData, setFormData] = useState({
        categoriaId: '',
        descricao: '',
        valor: '',
        data: ''
    });

    const [errors, setErrors] = useState({});
    const [categorias, setCategorias] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [novaCategoria, setNovaCategoria] = useState('');

    async function loadCategorias() {
        try {
            const response = await api.get('/api/despesas/getCategoriasDespesa');
            setCategorias(response.data);
        } catch (error) {
            alert('Erro ao carregar categorias: ' + (error.response?.data?.error || error.message));
        }
    }

    async function handleAddCategoria() {
        if (!novaCategoria) return;

        await api.post('/api/despesas/createCatDespesa', {
            nome: novaCategoria
        });

        setNovaCategoria('');
        setShowModal(false);
        loadCategorias();
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }

    function validate() {
        const newErrors = {};

        if (!formData.categoriaId) newErrors.categoria = 'Categoria é obrigatório';
        if (!formData.descricao) newErrors.descricao = 'Descrição é obrigatório';
        if (!formData.valor) newErrors.valor = 'Valor é obrigatória';
        if (!formData.data) newErrors.data = 'Telefone é obrigatório';

        return newErrors;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            setErrors({});

            console.log('Dados enviados:', formData);

            // const datenow = new Date().toISOString(); 

            await api.post('api/despesas/createDespesa', {
                categoriaId: parseInt(formData.categoriaId),
                descricao: formData.descricao,
                valor: parseFloat(formData.valor),
                data: formData.data
            });

            alert('Formulário enviado com sucesso!');
        }
    }

    return (
        <div className="container-fluid">
            <h2 className="mb-4 text-center text-primary">Cadastro de Despesas</h2>
            <div className="mb-3">
                <button
                    className="btn btn-secondary"
                    type="button"
                    onClick={() => setShowModal(true)}
                >
                    Add Categoria
                </button>
            </div>
            <form onSubmit={handleSubmit}>
                <div className='row'>
                    <div className="mb-2 col-6">
                        <label className="form-label">Categoria:</label>
                        <select
                            name="categoriaId"
                            className={`form-control ${errors.categoria ? 'is-invalid' : ''}`}
                            placeholder="Digite a categoria"
                            value={formData.categoriaId || ''}
                            onChange={handleChange}
                        >
                            <option value="">Selecione uma categoria</option>
                            {categorias.map(categoria => (
                                <option key={categoria.id} value={categoria.id}>
                                    {categoria.nome}
                                </option>
                            ))}
                        </select>
                        {errors.categoria && <div className="invalid-feedback">{errors.categoria}</div>}
                    </div>

                    <div className="mb-3 col-6">
                        <label className="form-label">Descrição:</label>
                        <input
                            type="text"
                            name="descricao"
                            className={`form-control ${errors.descricao ? 'is-invalid' : ''}`}
                            placeholder="Digite a descricao"
                            value={formData.descricao}
                            onChange={handleChange}
                        />
                        {errors.descricao && <div className="invalid-feedback">{errors.descricao}</div>}
                    </div>
                </div>

                <div className='row'>
                    <div className="mb-3 col-6">
                        <label className="form-label">Valor:</label>
                        <input
                            type="number"
                            name="valor"
                            className={`form-control ${errors.valor ? 'is-invalid' : ''}`}
                            placeholder="Digite o valor"
                            value={formData.valor}
                            onChange={handleChange}
                        />
                        {errors.valor && <div className="invalid-feedback">{errors.valor}</div>}
                    </div>

                    <div className="mb-3 col-6">
                        <label className="form-label">Data:</label>
                        <input
                            type="date"
                            name="data"
                            className={`form-control ${errors.valor ? 'is-invalid' : ''}`}
                            placeholder="Digite a Data"
                            value={formData.data}
                            onChange={handleChange}
                        />
                        {errors.data && <div className="invalid-feedback">{errors.data}</div>}
                    </div>

                </div>
                <div className="text-center mt-4">
                    <button type="submit" className="btn btn-primary col-2">
                        Enviar
                    </button>
                </div>
            </form>
            {showModal && (
                <div className="modal fade show d-block" tabIndex="-1">
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Nova Categoria</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowModal(false)}
                                />
                            </div>

                            <div className="modal-body">
                                <input
                                    className="form-control"
                                    value={novaCategoria}
                                    onChange={e => setNovaCategoria(e.target.value)}
                                />
                            </div>

                            <div className="modal-footer">
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancelar
                                </button>

                                <button
                                    className="btn btn-primary"
                                    onClick={handleAddCategoria}
                                >
                                    Salvar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}



export default CadastrarDespesa;
