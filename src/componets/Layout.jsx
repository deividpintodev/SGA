import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import '../pages/Dashboard/style-dashboard.css'
import logo from '../assets/image_01.svg'

function Layout() {


  const navigate = useNavigate()
  const location = useLocation()

  const menuAtivoPorRota = (() => {
    if (location.pathname.startsWith('/alunos')) return 'alunos'
    if (location.pathname.startsWith('/planos')) return 'planos'
    if (location.pathname.startsWith('/assinaturas')) return 'assinaturas'
    if (location.pathname.startsWith('/pagamentos')) return 'pagamentos'
    return null
  })()

  const [openMenus, setOpenMenus] = useState(
    menuAtivoPorRota ? [menuAtivoPorRota] : []
  )

  function toggleMenu(menu) {
    setOpenMenus((prev) => {
      if (menu === menuAtivoPorRota) return prev

      return prev.includes(menu)
        ? prev.filter((m) => m !== menu)
        : [...prev, menu]
    })
  }

  function handleLogout() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  useEffect(() => {
    if (!menuAtivoPorRota) return

    setOpenMenus((prev) =>
      prev.includes(menuAtivoPorRota) ? prev : [...prev, menuAtivoPorRota]
    )
  }, [menuAtivoPorRota])

  return (
    <div className="app-container">
      <aside className="sidebar">

        {/* LOGO */}
        <div className="tituloHome">
          <img src={logo} alt="Logo" className="image_02" />
          <h2 id="tituloSidebar">Energia do Corpo</h2>
          <span id="subtituloSidebar">
            Sistema de Gerenciamento de Assinaturas
          </span>
        </div>

        {/* MENU */}
        <nav className="menu">
          <ul>

            {/* DASHBOARD */}
            <li className="menu-item">
              <NavLink to="/home">
                <span className="icon">🏠</span>
                <span>Dashboard</span>
              </NavLink>
            </li>

            {/* ALUNOS */}
            <li className="menu-group">
              <button
                className="menu-trigger"
                onClick={() => toggleMenu('alunos')}
              >
                <span className="icon">👤</span>
                <span>Alunos</span>
              </button>

              {openMenus.includes('alunos') && (
                <ul className="submenu">
                  <li><NavLink to="/alunos/add">Cadastrar</NavLink></li>
                  <li><NavLink to="/alunos/listar">Listar</NavLink></li>
                  <li><NavLink to="/alunos/assinaturas">Assinaturas do Aluno</NavLink></li>
                </ul>
              )}
            </li>

            {/* PLANOS */}
            <li className="menu-group">
              <button
                className="menu-trigger"
                onClick={() => toggleMenu('planos')}
              >
                <span className="icon">📦</span>
                <span>Planos</span>
              </button>

              {openMenus.includes('planos') && (
                <ul className="submenu">
                  <li><NavLink to="/planos/add">Criar Plano</NavLink></li>
                  <li><NavLink to="/planos/list">Listar Planos</NavLink></li>
                </ul>
              )}
            </li>

            {/* ASSINATURAS */}
            <li className="menu-group">
              <button
                className="menu-trigger"
                onClick={() => toggleMenu('assinaturas')}
              >
                <span className="icon">📄</span>
                <span>Assinaturas</span>
              </button>

              {openMenus.includes('assinaturas') && (
                <ul className="submenu">
                  <li><NavLink to="/assinaturas/criar">Criar Assinatura</NavLink></li>
                  <li><NavLink to="/assinaturas/ativas">Ativas</NavLink></li>
                  <li><NavLink to="/assinaturas/vencendo">Vencendo</NavLink></li>
                </ul>
              )}
            </li>

            {/* PAGAMENTOS */}
            <li className="menu-group">
              <button
                className="menu-trigger"
                onClick={() => toggleMenu('pagamentos')}
              >
                <span className="icon">💰</span>
                <span>Pagamentos</span>
              </button>

              {openMenus.includes('pagamentos') && (
                <ul className="submenu">
                  <li><NavLink to="/pagamentos/pendentes">Pendentes</NavLink></li>
                  <li><NavLink to="/pagamentos/atrasados">Atrasados</NavLink></li>
                  <li><NavLink to="/pagamentos/historico">Histórico</NavLink></li>
                </ul>
              )}
            </li>

            {/* RELATÓRIOS */}
            <li className="menu-item">
              <NavLink to="/relatorios">
                <span className="icon">📊</span>
                <span>Relatórios</span>
              </NavLink>
            </li>

          </ul>
        </nav>

        {/* FOOTER */}
        <div className="footer">
          <span onClick={handleLogout} className="logout-link">🚪 Sair</span>
        </div>

      </aside>

      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
