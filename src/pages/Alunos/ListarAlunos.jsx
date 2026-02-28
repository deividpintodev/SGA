import api from '../../services/api';
import { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Card } from 'primereact/card';
import './style-ListarAlunos.css'

function ListarAlunos() {
    const [alunos, setAlunos] = useState([]);

    useEffect(() => {
        getAlunos();
    }, []);

    async function getAlunos() {
        try {
            const response = await api.get('/api/alunos');
            console.log(response)
            const dadosFormatados = response.data.map(aluno => ({
                id: aluno.id,
                nome: aluno.nome,
                idade: aluno.idade,
                email: aluno.contato?.email || 'Não informado',
                telefone: aluno.contato?.telCelular || 'Não informado'
            }));

            setAlunos(dadosFormatados);
            console.log(dadosFormatados);
        } catch (error) {
            console.error('Erro ao buscar alunos:', error.response?.data || error.message);
        }
    }

    // return (
    //     <div className="alunos-container">
    //         <h2 className="titulo">Lista de Alunos</h2>
    //         <div className="tabela-container">
    //             <table className="tabela-alunos">
    //                 <thead>
    //                     <tr>
    //                         <th>Nome</th>
    //                         <th>Email</th>
    //                         <th>Idade</th>
    //                         <th>Telefone</th>
    //                     </tr>
    //                 </thead>
    //                 <tbody>
    //                     {alunos.length > 0 ? (
    //                         alunos.map((aluno) => (
    //                             <tr key={aluno.id}>
    //                                 <td>{aluno.nome}</td>
    //                                 <td>{aluno.email}</td>
    //                                 <td>{aluno.idade}</td>
    //                                 <td>{aluno.telefone}</td>
    //                             </tr>
    //                         ))
    //                     ) : (
    //                         <tr>
    //                             <td colSpan="4">Nenhum aluno encontrado</td>
    //                         </tr>
    //                     )}
    //                 </tbody>
    //             </table>
    //         </div>
    //     </div>
    // );
    console.log(alunos);

    return (
        <div className="page-content">
            <Card title="Lista de Alunos" className="custom-card">
                <DataTable
                    value={alunos}
                    paginator
                    rows={10}
                    stripedRows
                    responsiveLayout="scroll"
                    scrollable
                    className="p-datatable-sm card-table"
                >
                    <Column field="id" header="ID"  sortable />
                    <Column field="nome" header="Nome"  sortable />
                    <Column field="email" header="Email" sortable />
                    <Column field="idade" header="Idade"  sortable />
                    <Column field="telefone" header="Telefone" sortable />
                </DataTable>
            </Card>
        </div>
    );

}

export default ListarAlunos;
