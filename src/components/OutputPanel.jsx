function OutputPanel({ message, type }) {
  if (!message) {
    return (
      <div className="card output-panel">
        <h2>📊 Output</h2>
        <div className="output-empty">
          <p>Waiting for action...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card output-panel">
      <h2>📊 Output</h2>
      <div className={`output-message ${type}`}>
        {type === 'success' && <span className="icon">✅</span>}
        {type === 'error' && <span className="icon">❌</span>}
        {type === 'info' && <span className="icon">ℹ️</span>}
        <span>{message}</span>
      </div>
    </div>
  )
}

export default OutputPanel
