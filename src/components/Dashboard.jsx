import './Dashboard.css'

function StatCard({ icone, label, valor, cor }) {
  return (
    <div className="stat-card" style={{ borderTopColor: cor }}>
      <div className="stat-icone" style={{ background: cor + '20', color: cor }}>
        {icone}
      </div>
      <div className="stat-info">
        <span className="stat-valor">{valor}</span>
        <span className="stat-label">{label}</span>
      </div>
    </div>
  )
}

function Dashboard({ totalAlunos, manha, tarde, noite, integral, cursosUnicos }) {
  return (
    <section className="dashboard">
      <h2 className="dashboard-titulo">📊 Visão Geral</h2>
      <div className="dashboard-grid">
        <StatCard
          icone="👥"
          label="Total de Alunos"
          valor={totalAlunos}
          cor="#1a73e8"
        />
        <StatCard
          icone="🌅"
          label="Turno Manhã"
          valor={manha}
          cor="#f59e0b"
        />
        <StatCard
          icone="☀️"
          label="Turno Tarde"
          valor={tarde}
          cor="#f97316"
        />
        <StatCard
          icone="🌙"
          label="Turno Noite"
          valor={noite}
          cor="#7c3aed"
        />
        <StatCard
          icone="📅"
          label="Integral"
          valor={integral}
          cor="#10b981"
        />
        <StatCard
          icone="🎓"
          label="Cursos Distintos"
          valor={cursosUnicos}
          cor="#ef4444"
        />
      </div>
    </section>
  )
}

export default Dashboard
