import { useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../../services/api'

function CriarUsuario() {

    const inputCreateUser = useRef()
    const inputCreatePassw = useRef()
    const navigate = useNavigate()

    async function handleCreateUser(e) {
        e.preventDefault()

        try {
            const response = await api.post('api/user/createUser', {
                login: inputCreateUser.current.value,
                password: inputCreatePassw.current.value
            })

            if (response.status === 201) {
                alert('Usuário criado com sucesso!')
                navigate('/login')
            }
        } catch (err) {
            if (err.response && err.response.status === 400) {
                alert(err.response.data.error)
            }
            else {
                alert('Erro ao criar usuário: ' + (err.response?.data?.error || err.message))
            }
            console.error('Erro detalhado:', err)
        }
    }

    return (
        <div className="container">
            <form>
                <h1>Criar usuário</h1>
                <input placeholder="Login" type="text"  ref={inputCreateUser} />
                <input placeholder="Senha" type="password" ref={inputCreatePassw} />
                <button onClick={handleCreateUser}>Criar</button>
                <p>
                    Já tem uma conta?
                    <Link to="/login"> Fazer login</Link>
                </p>
            </form>
        </div>
    )
}

export default CriarUsuario