import { useState } from 'react'

function ParkRemove({ slots, onParkVehicle, onRemoveVehicle }) {
  const [needsEV, setNeedsEV] = useState(false)
  const [needsCover, setNeedsCover] = useState(false)
  const [removeSlotNo, setRemoveSlotNo] = useState('')

  const handlePark = (e) => {
    e.preventDefault()
    onParkVehicle(needsEV, needsCover)
    // Don't reset preferences as user might park multiple similar vehicles
  }

  const handleRemove = (e) => {
    e.preventDefault()
    if (removeSlotNo) {
      onRemoveVehicle(removeSlotNo)
      setRemoveSlotNo('')
    }
  }

  return (
    <div className="card">
      <h2>🚗 Park / Remove Vehicle</h2>
      
      {/* Park Vehicle Section */}
      <div className="section">
        <h3>Park Vehicle</h3>
        <form onSubmit={handlePark}>
          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={needsEV}
                onChange={(e) => setNeedsEV(e.target.checked)}
              />
              <span>⚡ Needs EV Charging</span>
            </label>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={needsCover}
                onChange={(e) => setNeedsCover(e.target.checked)}
              />
              <span>🏠 Needs Cover</span>
            </label>
          </div>

          <button type="submit" className="btn btn-success">
            Park Vehicle
          </button>
        </form>
      </div>

      <div className="divider"></div>

      {/* Remove Vehicle Section */}
      <div className="section">
        <h3>Remove Vehicle</h3>
        <form onSubmit={handleRemove}>
          <div className="form-group">
            <label htmlFor="removeSlotNo">Slot Number *</label>
            <input
              type="number"
              id="removeSlotNo"
              value={removeSlotNo}
              onChange={(e) => setRemoveSlotNo(e.target.value)}
              placeholder="Enter slot number"
              min="1"
              required
            />
          </div>

          <button type="submit" className="btn btn-danger">
            Remove Vehicle
          </button>
        </form>
      </div>
    </div>
  )
}

export default ParkRemove
