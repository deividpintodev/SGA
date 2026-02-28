
import React from 'react'
import ReactDOM from 'react-dom/client'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Dashboard from './pages/Dashboard/index.jsx'
import Login from './pages/Login/login.jsx'
import CriarUsuario from './pages/User/add.jsx'
import ProtectedRoute from './routes/protectedRoute.jsx'
import CadastrarAluno from './pages/Alunos/add.jsx'
import ListarAlunos from './pages/Alunos/ListarAlunos.jsx'
import CriarPlano from './pages/Planos/add.jsx'
import Layout from './componets/Layout.jsx'
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import RegistrarDespesa from './pages/RegistrarDespesa/add.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/criar-usuario" element={<CriarUsuario />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path='home' element={<Dashboard />} />
          <Route path='alunos/add' element={<CadastrarAluno />} />
          <Route path='alunos/listar' element={<ListarAlunos />} />
          <Route path='registrar-despesa' element={<RegistrarDespesa />} />
          <Route path='planos/add' element={<CriarPlano />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode >,
)
