import CardAluno from './CardAluno'
import './ListaAlunos.css'

function ListaAlunos({ alunos }) {
  if (alunos.length === 0) {
    return (
      <div className="lista-vazia">
        <span className="lista-vazia-icone">📭</span>
        <p>Nenhum aluno cadastrado ainda.</p>
        <small>Use o formulário acima para adicionar o primeiro aluno.</small>
      </div>
    )
  }

  return (
    <div className="lista-alunos">
      {alunos.map((aluno) => (
        <CardAluno key={aluno.id} aluno={aluno} />
      ))}
    </div>
  )
}

export default ListaAlunos
