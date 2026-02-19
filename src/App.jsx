import { useState } from 'react'
import AddSlotForm from './components/AddSlotForm'
import SlotList from './components/SlotList'
import ParkRemove from './components/ParkRemove'
import OutputPanel from './components/OutputPanel'
import './App.css'

function App() {
  const [slots, setSlots] = useState([])
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('info')

  // Add a new parking slot
  const addSlot = (slotNo, isCovered, isEVCharging) => {
    // Validate slot number
    if (!slotNo || slotNo <= 0) {
      showMessage('Please enter a valid slot number', 'error')
      return false
    }

    // Check if slot already exists
    if (slots.find(s => s.slotNo === parseInt(slotNo))) {
      showMessage(`Slot ${slotNo} already exists`, 'error')
      return false
    }

    const newSlot = {
      slotNo: parseInt(slotNo),
      isCovered,
      isEVCharging,
      isOccupied: false
    }

    setSlots([...slots, newSlot].sort((a, b) => a.slotNo - b.slotNo))
    showMessage(`Slot ${slotNo} added successfully`, 'success')
    return true
  }

  // Park a vehicle with preference requirements
  const parkVehicle = (needsEV, needsCover) => {
    // Filter available slots
    const availableSlots = slots.filter(slot => 
      !slot.isOccupied &&
      (!needsEV || slot.isEVCharging) &&
      (!needsCover || slot.isCovered)
    )

    if (availableSlots.length === 0) {
      showMessage('No slot available', 'error')
      return
    }

    // Find the nearest (lowest slot number) available slot
    const nearestSlot = availableSlots.reduce((prev, curr) => 
      prev.slotNo < curr.slotNo ? prev : curr
    )

    // Mark slot as occupied
    setSlots(slots.map(slot =>
      slot.slotNo === nearestSlot.slotNo
        ? { ...slot, isOccupied: true }
        : slot
    ))

    showMessage(`Vehicle parked at Slot ${nearestSlot.slotNo}`, 'success')
  }

  // Remove vehicle from a slot
  const removeVehicle = (slotNo) => {
    const slot = slots.find(s => s.slotNo === parseInt(slotNo))

    if (!slot) {
      showMessage(`Slot ${slotNo} does not exist`, 'error')
      return
    }

    if (!slot.isOccupied) {
      showMessage(`Slot ${slotNo} is already empty`, 'error')
      return
    }

    setSlots(slots.map(s =>
      s.slotNo === parseInt(slotNo)
        ? { ...s, isOccupied: false }
        : s
    ))

    showMessage(`Vehicle removed from Slot ${slotNo}`, 'success')
  }

  // Show message with type
  const showMessage = (msg, type = 'info') => {
    setMessage(msg)
    setMessageType(type)
    setTimeout(() => setMessage(''), 5000)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚗 Smart Parking Lot System</h1>
        <p>Manage your parking slots efficiently</p>
      </header>

      <div className="container">
        <div className="left-panel">
          <AddSlotForm onAddSlot={addSlot} />
          <ParkRemove 
            slots={slots}
            onParkVehicle={parkVehicle}
            onRemoveVehicle={removeVehicle}
          />
        </div>

        <div className="right-panel">
          <OutputPanel message={message} type={messageType} />
          <SlotList slots={slots} />
        </div>
      </div>

      <footer className="app-footer">
        <p>Total Slots: {slots.length} | Occupied: {slots.filter(s => s.isOccupied).length} | Available: {slots.filter(s => !s.isOccupied).length}</p>
      </footer>
    </div>
  )
}

export default App
