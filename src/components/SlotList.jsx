function SlotList({ slots }) {
  if (slots.length === 0) {
    return (
      <div className="card">
        <h2>🅿️ Parking Slots</h2>
        <div className="empty-state">
          <p>No parking slots added yet</p>
          <p className="empty-hint">Add your first slot using the form above</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>🅿️ Parking Slots ({slots.length})</h2>
      <div className="slot-grid">
        {slots.map(slot => (
          <div
            key={slot.slotNo}
            className={`slot-card ${slot.isOccupied ? 'occupied' : 'available'}`}
          >
            <div className="slot-number">#{slot.slotNo}</div>
            <div className="slot-status">
              {slot.isOccupied ? '🚗 Occupied' : '✅ Available'}
            </div>
            <div className="slot-features">
              {slot.isCovered && <span className="feature">🏠 Covered</span>}
              {slot.isEVCharging && <span className="feature">⚡ EV</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SlotList
