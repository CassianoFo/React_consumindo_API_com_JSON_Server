import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import Modal from './components/Modal'
import FormularioAluno from './components/FormularioAluno'
import ListaAlunos from './components/ListaAlunos'
import './App.css'

const API_URL = 'http://localhost:3001/alunos'

function App() {
  const [alunos, setAlunos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [modalAberto, setModalAberto] = useState(false)
  const [mensagemSucesso, setMensagemSucesso] = useState('')

  useEffect(() => {
    buscarAlunos()
  }, [])

  async function buscarAlunos() {
    try {
      setCarregando(true)
      setErro(null)
      const resposta = await fetch(API_URL)
      if (!resposta.ok) throw new Error('Erro ao buscar alunos. Verifique se o JSON Server está rodando na porta 3001.')
      const dados = await resposta.json()
      setAlunos(dados)
    } catch (err) {
      setErro(err.message)
    } finally {
      setCarregando(false)
    }
  }

  async function cadastrarAluno(novoAluno) {
    const resposta = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novoAluno),
    })
    if (!resposta.ok) throw new Error('Erro ao cadastrar aluno.')
    const alunoCadastrado = await resposta.json()
    setAlunos((prev) => [...prev, alunoCadastrado])
    setModalAberto(false)
    setMensagemSucesso(`Aluno "${alunoCadastrado.nome}" cadastrado com sucesso!`)
    setTimeout(() => setMensagemSucesso(''), 5000)
  }

  // Estatísticas para o dashboard
  const totalAlunos = alunos.length
  const porTurno = (turno) => alunos.filter((a) => a.turno === turno).length
  const cursosUnicos = [...new Set(alunos.map((a) => a.curso).filter(Boolean))].length

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-left">
          <span className="header-icon">🎓</span>
          <div>
            <h1>Cadastro de Alunos</h1>
            <p>Gerencie os alunos da sua instituição de forma simples</p>
          </div>
        </div>
        <button className="btn-novo-aluno" onClick={() => setModalAberto(true)}>
          + Novo Aluno
        </button>
      </header>

      <main className="app-main">
        {/* ── Toast de sucesso ── */}
        {mensagemSucesso && (
          <div className="toast-sucesso">
            <span>✅</span>
            <span>{mensagemSucesso}</span>
            <button onClick={() => setMensagemSucesso('')} className="toast-fechar">✕</button>
          </div>
        )}

        {/* ── Cards do dashboard ── */}
        <Dashboard
          totalAlunos={totalAlunos}
          manha={porTurno('Manhã')}
          tarde={porTurno('Tarde')}
          noite={porTurno('Noite')}
          integral={porTurno('Integral')}
          cursosUnicos={cursosUnicos}
        />

        {/* ── Lista de alunos ── */}
        <section className="secao-lista">
          <div className="secao-titulo">
            <h2>📋 Alunos Cadastrados</h2>
            <div className="secao-titulo-acoes">
              <span className="badge-contador">
                {totalAlunos} {totalAlunos === 1 ? 'aluno' : 'alunos'}
              </span>
              <button className="btn-adicionar-sm" onClick={() => setModalAberto(true)}>
                + Adicionar
              </button>
            </div>
          </div>

          {erro && (
            <div className="alert-erro">
              <span>⚠️ {erro}</span>
              <button onClick={buscarAlunos} className="btn-retry">Tentar novamente</button>
            </div>
          )}

          {carregando ? (
            <div className="carregando">
              <div className="spinner" />
              <p>Carregando alunos...</p>
            </div>
          ) : (
            <ListaAlunos alunos={alunos} />
          )}
        </section>
      </main>

      {/* ── Modal de cadastro ── */}
      <Modal aberto={modalAberto} onFechar={() => setModalAberto(false)} titulo="Cadastrar Novo Aluno">
        <FormularioAluno onCadastrar={cadastrarAluno} onCancelar={() => setModalAberto(false)} />
      </Modal>
    </div>
  )
}

export default App
