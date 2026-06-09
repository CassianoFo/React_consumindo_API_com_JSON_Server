import './CardAluno.css'

// Gera as iniciais do nome para o avatar
function getIniciais(nome) {
  return nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('')
}

// Formata data de nascimento e calcula a idade
function formatarData(dataStr) {
  if (!dataStr) return '—'
  const [ano, mes, dia] = dataStr.split('-')
  const data = new Date(ano, mes - 1, dia)
  const hoje = new Date()
  let idade = hoje.getFullYear() - data.getFullYear()
  const m = hoje.getMonth() - data.getMonth()
  if (m < 0 || (m === 0 && hoje.getDate() < data.getDate())) idade--
  return `${dia}/${mes}/${ano} (${idade} anos)`
}

// Cor de badge por turno
const TURNO_COR = {
  Manhã: '#e3f2fd',
  Tarde: '#fff8e1',
  Noite: '#ede7f6',
  Integral: '#e8f5e9',
}

const TURNO_TEXTO = {
  Manhã: '#0d47a1',
  Tarde: '#f57f17',
  Noite: '#4527a0',
  Integral: '#2e7d32',
}

function CardAluno({ aluno }) {
  const { nome, email, matricula, curso, dataNascimento, turno } = aluno
  const corFundo = TURNO_COR[turno] || '#f5f5f5'
  const corTexto = TURNO_TEXTO[turno] || '#333'

  return (
    <div className="card-aluno">
      <div className="card-topo">
        <div className="avatar">{getIniciais(nome)}</div>
        <div className="card-info-principal">
          <h3 className="card-nome">{nome}</h3>
          <span
            className="badge-turno"
            style={{ backgroundColor: corFundo, color: corTexto }}
          >
            {turno}
          </span>
        </div>
      </div>

      <div className="card-detalhes">
        <div className="detalhe">
          <span className="detalhe-icone">🎫</span>
          <div>
            <span className="detalhe-label">Matrícula</span>
            <span className="detalhe-valor">{matricula}</span>
          </div>
        </div>

        <div className="detalhe">
          <span className="detalhe-icone">📧</span>
          <div>
            <span className="detalhe-label">E-mail</span>
            <span className="detalhe-valor">{email}</span>
          </div>
        </div>

        <div className="detalhe">
          <span className="detalhe-icone">📚</span>
          <div>
            <span className="detalhe-label">Curso</span>
            <span className="detalhe-valor">{curso}</span>
          </div>
        </div>

        <div className="detalhe">
          <span className="detalhe-icone">🎂</span>
          <div>
            <span className="detalhe-label">Nascimento</span>
            <span className="detalhe-valor">{formatarData(dataNascimento)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CardAluno
