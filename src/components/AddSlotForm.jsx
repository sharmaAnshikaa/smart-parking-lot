import { useState } from 'react'

function AddSlotForm({ onAddSlot }) {
  const [slotNo, setSlotNo] = useState('')
  const [isCovered, setIsCovered] = useState(false)
  const [isEVCharging, setIsEVCharging] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const success = onAddSlot(slotNo, isCovered, isEVCharging)
    
    if (success) {
      // Reset form
      setSlotNo('')
      setIsCovered(false)
      setIsEVCharging(false)
    }
  }

  return (
    <div className="card">
      <h2>➕ Add Parking Slot</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="slotNo">Slot Number *</label>
          <input
            type="number"
            id="slotNo"
            value={slotNo}
            onChange={(e) => setSlotNo(e.target.value)}
            placeholder="Enter slot number"
            min="1"
            required
          />
        </div>

        <div className="checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={isCovered}
              onChange={(e) => setIsCovered(e.target.checked)}
            />
            <span>🏠 Covered Parking</span>
          </label>

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={isEVCharging}
              onChange={(e) => setIsEVCharging(e.target.checked)}
            />
            <span>⚡ EV Charging</span>
          </label>
        </div>

        <button type="submit" className="btn btn-primary">
          Add Slot
        </button>
      </form>
    </div>
  )
}

export default AddSlotForm
