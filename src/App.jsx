import NameForm from './components/NameForm'

export default function App() {
  return (
    <main className="app">
      <h1>Name Form</h1>
      <p className="tagline">Enter a name and submit — the name appears below the form.</p>
      <NameForm />
      <footer className="footer"><small>Built with Vite + React</small></footer>
    </main>
  )
}
