import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import api from '../../services/api'

function CadastrarAluno() {
    const [academias, setAcademias] = useState([]);

    useEffect(() => {
        getAcademias();
    }, []);

    async function getAcademias() {
        try {
            const response = await api.get('/api/academias');
            console.log(response)
            setAcademias(response.data);
        } catch (error) {
            console.error('Erro ao buscar academias:', error.response?.data || error.message);
        }
    }

    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        idade: '',
        telefone: '',
        academia: ''
    });

    const [errors, setErrors] = useState({});

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }

    function validate() {
        const newErrors = {};

        if (!formData.nome) newErrors.nome = 'Nome é obrigatório';
        if (!formData.email) newErrors.email = 'Email é obrigatório';
        if (!formData.idade) newErrors.idade = 'Idade é obrigatória';
        if (!formData.telefone) newErrors.telefone = 'Telefone é obrigatório';
        if (!formData.academia) newErrors.academia = 'Academia é obrigatória';

        return newErrors;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});

        try {
            await api.post('api/alunos', {
                nome: formData.nome,
                email: formData.email,
                idade: Number(formData.idade),
                telefone: formData.telefone,
                academiaId: Number(formData.academia)
            });

            alert('Aluno cadastrado com sucesso!');
            setFormData({ nome: '', email: '', idade: '', telefone: '', academia: '' });

        } catch (error) {
            if (error.response?.status === 409) {
                alert(error.response.data.error)
            } else {
                alert('Erro ao cadastrar aluno. Tente novamente.');
            }
        }
    }


    return (
        <div className="container-fluid">
            <h2 className="mb-4 text-center text-primary">Cadastro de Alunos</h2>
            <form onSubmit={handleSubmit}>
                <div className='row'>
                    <div className="mb-2 col-6">
                        <label className="form-label">Nome:</label>
                        <input
                            type="text"
                            name="nome"
                            className={`form-control ${errors.nome ? 'is-invalid' : ''}`}
                            placeholder="Digite seu nome"
                            value={formData.nome}
                            onChange={handleChange}
                        />
                        {errors.nome && <div className="invalid-feedback">{errors.nome}</div>}
                    </div>

                    <div className="mb-3 col-6">
                        <label className="form-label">Email:</label>
                        <input
                            type="email"
                            name="email"
                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                            placeholder="Digite seu email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                </div>

                <div className='row'>
                    <div className="mb-3 col-6">
                        <label className="form-label">Idade:</label>
                        <input
                            type="number"
                            name="idade"
                            className={`form-control ${errors.idade ? 'is-invalid' : ''}`}
                            placeholder="Digite sua idade"
                            value={formData.idade}
                            onChange={handleChange}
                        />
                        {errors.idade && <div className="invalid-feedback">{errors.idade}</div>}
                    </div>

                    <div className="mb-3 col-6">
                        <label className="form-label">Telefone:</label>
                        <input
                            type="tel"
                            name="telefone"
                            className={`form-control ${errors.telefone ? 'is-invalid' : ''}`}
                            placeholder="Digite seu Telefone"
                            value={formData.telefone}
                            onChange={handleChange}
                        />
                        {errors.telefone && <div className="invalid-feedback">{errors.telefone}</div>}
                    </div>

                    <div className="mb-3 col-6">
                        <label className="form-label">Academia:</label>

                        <select
                            name="academia"
                            className={`form-select ${errors.academia ? 'is-invalid' : ''}`}
                            value={formData.academia}
                            onChange={handleChange}
                        >
                            <option value="">Selecione uma academia</option>

                            {academias.map((academia) => (
                                <option key={academia.id} value={academia.id}>
                                    {academia.nome}
                                </option>
                            ))}
                        </select>

                        {errors.academia && (
                            <div className="invalid-feedback">{errors.academia}</div>
                        )}
                    </div>


                </div>
                <div className="text-center mt-4">
                    <button type="submit" className="btn btn-primary col-2">
                        Enviar
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CadastrarAluno;
