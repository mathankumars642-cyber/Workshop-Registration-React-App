import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // State for storing the list of workshop attendees
  const [participants, setParticipants] = useState(() => {
    const saved = localStorage.getItem('workshop_attendees')
    return saved ? JSON.parse(saved) : []
  })

  // Form input fields state
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [workshop, setWorkshop] = useState('')

  // State for managing status messages
  const [message, setMessage] = useState({ text: '', type: '' })

  // Sync state changes with localStorage whenever participants list updates
  useEffect(() => {
    localStorage.setItem('workshop_attendees', JSON.stringify(participants))
  }, [participants])

  // Clear confirmation/error messages automatically after 4 seconds
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: '', type: '' })
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [message])

  // Function to register a new user
  const handleRegister = (e) => {
    e.preventDefault()

    const cleanName = fullName.trim()
    const cleanEmail = email.trim().toLowerCase()

    if (!cleanName || !cleanEmail || !workshop) {
      setMessage({ text: 'Please fill out all fields.', type: 'error' })
      return
    }

    // Check for duplicate registrations
    const isDuplicate = participants.some(
      (p) => p.email === cleanEmail && p.workshop === workshop
    )

    if (isDuplicate) {
      setMessage({
        text: 'Error: This email is already registered for this specific workshop.',
        type: 'error',
      })
      return
    }

    const newRegistration = {
      id: Date.now(), // Unique ID using timestamp
      name: cleanName,
      email: cleanEmail,
      workshop: workshop,
    }

    setParticipants([...participants, newRegistration])

    setMessage({
      text: `Success! A confirmation message was dispatched to ${cleanName}.`,
      type: 'success',
    })

    // Clear form inputs
    setFullName('')
    setEmail('')
    setWorkshop('')
  }

  // Function to delete a user registration
  const handleDelete = (id, name) => {
    // Beginner-friendly browser native confirmation window
    const dynamicConfirm = window.confirm(`Are you sure you want to remove ${name} from the workshop?`)
    
    if (dynamicConfirm) {
      const remainingParticipants = participants.filter((p) => p.id !== id)
      setParticipants(remainingParticipants)
      
      setMessage({
        text: `Registration for ${name} has been successfully removed.`,
        type: 'error', // Styled as red banner notice
      })
    }
  }

  return (
    <main id="center">
      <h1>Workshop Registration System</h1>

      {/* Banner Notice Alerts */}
      {message.text && (
        <div className={`message-banner ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Input Registration Form Card */}
      <div className="card">
        <h2>Register Participant</h2>
        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Jane Doe"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. jane@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="workshop">Choose Workshop</label>
            <select
              id="workshop"
              value={workshop}
              onChange={(e) => setWorkshop(e.target.value)}
              required
            >
              <option value="" disabled>-- Select an option --</option>
              <option value="React Framework Basics">React Framework Basics</option>
              <option value="Introduction to Vite & Build Tools">Introduction to Vite & Build Tools</option>
              <option value="Advanced Modern CSS Secrets">Advanced Modern CSS Secrets</option>
            </select>
          </div>

          <button type="submit" className="submit-btn">
            Confirm Registration
          </button>
        </form>
      </div>

      {/* Roster / Participant Logs Table Grid */}
      <h2>Current Workshop Roster</h2>
      <div className="table-container">
        {participants.length === 0 ? (
          <p className="empty-text">No users currently registered. Be the first!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email Address</th>
                <th>Selected Workshop</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((person) => (
                <tr key={person.id}>
                  <td>{person.name}</td>
                  <td>{person.email}</td>
                  <td>{person.workshop}</td>
                  <td>
                    <button 
                      type="button" 
                      className="delete-btn"
                      onClick={() => handleDelete(person.id, person.name)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </main>
  )
}

export default App