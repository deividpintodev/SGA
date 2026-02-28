import { useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../../services/api'
import './style-login.css'

function Login() {

    const inputLogin = useRef()
    const inputPassword = useRef()
    const navigate = useNavigate()

    async function tryLogin(e) {
        e.preventDefault()

        try {
            const response = await api.post('/api/user/login', {
                login: inputLogin.current.value,
                password: inputPassword.current.value
            });
            console.log(response);
            if (response.status === 200) {
                localStorage.setItem('token', response.data.token)
                localStorage.setItem('userId', response.data.userId)
                navigate('/home')
            } else {
                alert('Login Inválido! Tente novamente.')
            }
        } catch (err) {
            alert('Erro ao tentar fazer o login')
            console.log(err)
        }
    }

    return (
        <div className='page-login'>
            <div className="container" id='container-login'>
                <img src="src/assets/image_01.svg" alt="Academia Energia do Corpo" className='image_01' />
                {/* <h1 className='tituloLogin'>BEM-VINDO A ENERGIA DO CORPO</h1> */}

                <form onSubmit={tryLogin}>
                    <div className='form-group'>
                        <label className="label-login" htmlFor="login">Login:</label>
                        <input
                            placeholder="Digite seu login"
                            id="login"
                            type="text"
                            ref={inputLogin}
                            required
                        />
                    </div>

                    <div className='form-group'>
                        <label className="label-login" htmlFor="senha">Senha:</label>
                        <input
                            placeholder="Digite sua senha"
                            type="password"
                            id='senha'
                            ref={inputPassword}
                            required
                        />
                    </div>

                    <button type="submit">ENTRAR</button>

                    <p>
                        Não tem um login?
                        <Link to="/criar-usuario"> Criar usuário</Link>
                    </p>
                </form>
            </div>
        </div>
    )
}

export default Login
