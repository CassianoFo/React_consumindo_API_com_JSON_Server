import { useState } from 'react'
import './FormularioAluno.css'

const ESTADO_INICIAL = {
  nome: '',
  email: '',
  matricula: '',
  curso: '',
  dataNascimento: '',
  turno: '',
}

const CURSOS = [
  'Análise e Desenvolvimento de Sistemas',
  'Ciência da Computação',
  'Engenharia de Software',
  'Sistemas de Informação',
  'Redes de Computadores',
  'Banco de Dados',
  'Inteligência Artificial',
  'Outro',
]

function FormularioAluno({ onCadastrar, onCancelar }) {
  const [form, setForm] = useState(ESTADO_INICIAL)
  const [erros, setErros] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [erroEnvio, setErroEnvio] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (erros[name]) {
      setErros((prev) => ({ ...prev, [name]: '' }))
    }
  }

  function validar() {
    const novosErros = {}
    if (!form.nome.trim())
      novosErros.nome = 'Nome é obrigatório.'
    else if (form.nome.trim().length < 3)
      novosErros.nome = 'Nome deve ter ao menos 3 caracteres.'

    if (!form.email.trim())
      novosErros.email = 'E-mail é obrigatório.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      novosErros.email = 'Informe um e-mail válido.'

    if (!form.matricula.trim())
      novosErros.matricula = 'Matrícula é obrigatória.'

    if (!form.curso)
      novosErros.curso = 'Selecione um curso.'

    if (!form.dataNascimento)
      novosErros.dataNascimento = 'Data de nascimento é obrigatória.'

    if (!form.turno)
      novosErros.turno = 'Selecione o turno.'

    return novosErros
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setErroEnvio('')
    const novosErros = validar()
    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros)
      return
    }
    try {
      setEnviando(true)
      await onCadastrar({ ...form })
      setForm(ESTADO_INICIAL)
      setErros({})
    } catch (err) {
      setErroEnvio(err.message)
    } finally {
      setEnviando(false)
    }
  }

  function handleLimpar() {
    setForm(ESTADO_INICIAL)
    setErros({})
    setErroEnvio('')
  }

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      {erroEnvio && (
        <div className="form-erro-geral">⚠️ {erroEnvio}</div>
      )}

      <p className="form-legenda">
        Todos os campos marcados com <span className="asterisco">*</span> são obrigatórios.
      </p>

      <div className="form-grid">

        {/* Nome */}
        <div className={`form-grupo ${erros.nome ? 'invalido' : form.nome ? 'valido' : ''}`}>
          <label htmlFor="nome">
            Nome completo <span className="asterisco">*</span>
          </label>
          <input
            type="text"
            id="nome"
            name="nome"
            placeholder="Ex: João da Silva"
            value={form.nome}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={!!erros.nome}
          />
          {erros.nome
            ? <span className="msg-erro" role="alert">⚠ {erros.nome}</span>
            : form.nome && <span className="msg-ok">✓ Preenchido</span>
          }
        </div>

        {/* E-mail */}
        <div className={`form-grupo ${erros.email ? 'invalido' : form.email ? 'valido' : ''}`}>
          <label htmlFor="email">
            E-mail <span className="asterisco">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Ex: joao@email.com"
            value={form.email}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={!!erros.email}
          />
          {erros.email
            ? <span className="msg-erro" role="alert">⚠ {erros.email}</span>
            : form.email && <span className="msg-ok">✓ Preenchido</span>
          }
        </div>

        {/* Matrícula */}
        <div className={`form-grupo ${erros.matricula ? 'invalido' : form.matricula ? 'valido' : ''}`}>
          <label htmlFor="matricula">
            Matrícula <span className="asterisco">*</span>
          </label>
          <input
            type="text"
            id="matricula"
            name="matricula"
            placeholder="Ex: 2024010"
            value={form.matricula}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={!!erros.matricula}
          />
          {erros.matricula
            ? <span className="msg-erro" role="alert">⚠ {erros.matricula}</span>
            : form.matricula && <span className="msg-ok">✓ Preenchido</span>
          }
        </div>

        {/* Data de nascimento */}
        <div className={`form-grupo ${erros.dataNascimento ? 'invalido' : form.dataNascimento ? 'valido' : ''}`}>
          <label htmlFor="dataNascimento">
            Data de nascimento <span className="asterisco">*</span>
          </label>
          <input
            type="date"
            id="dataNascimento"
            name="dataNascimento"
            value={form.dataNascimento}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={!!erros.dataNascimento}
          />
          {erros.dataNascimento
            ? <span className="msg-erro" role="alert">⚠ {erros.dataNascimento}</span>
            : form.dataNascimento && <span className="msg-ok">✓ Preenchido</span>
          }
        </div>

        {/* Curso */}
        <div className={`form-grupo ${erros.curso ? 'invalido' : form.curso ? 'valido' : ''}`}>
          <label htmlFor="curso">
            Curso <span className="asterisco">*</span>
          </label>
          <select
            id="curso"
            name="curso"
            value={form.curso}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={!!erros.curso}
          >
            <option value="">Selecione o curso...</option>
            {CURSOS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {erros.curso
            ? <span className="msg-erro" role="alert">⚠ {erros.curso}</span>
            : form.curso && <span className="msg-ok">✓ Selecionado</span>
          }
        </div>

        {/* Turno */}
        <div className={`form-grupo ${erros.turno ? 'invalido' : form.turno ? 'valido' : ''}`}>
          <label htmlFor="turno">
            Turno <span className="asterisco">*</span>
          </label>
          <select
            id="turno"
            name="turno"
            value={form.turno}
            onChange={handleChange}
            required
            aria-required="true"
            aria-invalid={!!erros.turno}
          >
            <option value="">Selecione o turno...</option>
            <option value="Manhã">Manhã</option>
            <option value="Tarde">Tarde</option>
            <option value="Noite">Noite</option>
            <option value="Integral">Integral</option>
          </select>
          {erros.turno
            ? <span className="msg-erro" role="alert">⚠ {erros.turno}</span>
            : form.turno && <span className="msg-ok">✓ Selecionado</span>
          }
        </div>

      </div>

      <div className="form-acoes">
        {onCancelar && (
          <button type="button" className="btn btn-cancelar" onClick={onCancelar}>
            Cancelar
          </button>
        )}
        <button type="button" className="btn btn-limpar" onClick={handleLimpar}>
          🗑 Limpar
        </button>
        <button type="submit" className="btn btn-cadastrar" disabled={enviando}>
          {enviando ? '⏳ Cadastrando...' : '💾 Cadastrar Aluno'}
        </button>
      </div>
    </form>
  )
}

export default FormularioAluno
