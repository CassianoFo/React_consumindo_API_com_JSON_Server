import { useEffect } from 'react'
import './Modal.css'

function Modal({ aberto, onFechar, titulo, children }) {
  // Fecha com tecla ESC
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onFechar()
    }
    if (aberto) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [aberto, onFechar])

  if (!aberto) return null

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onFechar() }}>
      <div className="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
        <div className="modal-cabecalho">
          <h2 id="modal-titulo">➕ {titulo}</h2>
          <button className="modal-fechar" onClick={onFechar} aria-label="Fechar modal">✕</button>
        </div>
        <div className="modal-corpo">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal
