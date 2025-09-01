import { useState } from 'react'

export default function NameForm() {
  const [name, setName] = useState('')
  const [submittedName, setSubmittedName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError('Please enter a name before submitting.')
      return
    }
    setSubmittedName(trimmed)
    setName('')      // clear input after submit (optional)
    setError('')
  }

  return (
    <section className="name-form" aria-label="Name form">
      <form onSubmit={handleSubmit} className="form" noValidate>
        <label htmlFor="nameInput" className="label">Name</label>
        <input
          id="nameInput"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="input"
          aria-describedby="nameHelp nameError"
        />
        <div className="actions">
          <button type="submit" className="btn">Submit</button>
          <button
            type="button"
            className="btn ghost"
            onClick={() => { setName(''); setError('') }}
            title="Clear"
          >
            Clear
          </button>
        </div>
      </form>

      {error && <p id="nameError" className="error" role="alert">{error}</p>}

      <div className="result" aria-live="polite">
        <p className="result-label">Submitted name:</p>
        <p className="result-value">{submittedName || <span className="muted">No name submitted yet.</span>}</p>
      </div>
    </section>
  )
}
