import { useEffect, useState, type FormEvent } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth'
import { auth } from './firebase'
import './App.css'

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(Boolean(auth))
  const [busy, setBusy] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!auth) return
    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)
      setLoading(false)
    }, () => {
      setError('Não foi possível verificar a sessão. Recarregue a página.')
      setLoading(false)
    })
  }, [])

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!auth || busy) return
    setBusy(true)
    setError('')
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password)
      setPassword('')
    } catch {
      setPassword('')
      setError('Não foi possível entrar. Confira seus dados e tente novamente.')
    } finally {
      setBusy(false)
    }
  }

  async function handleLogout() {
    if (!auth || busy) return
    setBusy(true)
    setError('')
    try {
      await signOut(auth)
      setEmail('')
      setPassword('')
    } catch {
      setError('Não foi possível sair. Tente novamente.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="shell">
      <header>
        <p className="eyebrow">SEU ESPAÇO, SUA VIDA</p>
        <h1>LifeOS</h1>
        <p>Uma base privada para planejar a vida a dois.</p>
      </header>
      <section className="card" aria-labelledby="section-title">
        {!auth ? (
          <>
            <h2 id="section-title">Configuração necessária</h2>
            <p>Configure o Firebase no arquivo <code>.env.local</code> para habilitar o acesso. Consulte o README.</p>
          </>
        ) : loading ? (
          <h2 id="section-title">Verificando sessão…</h2>
        ) : user ? (
          <>
            <h2 id="section-title">Bem-vindo</h2>
            <p>Você entrou como {user.email}.</p>
            <p>Os módulos do planner e o vínculo familiar ainda estão em desenvolvimento. Nenhum dado pessoal é armazenado neste aplicativo por enquanto.</p>
            <button type="button" onClick={handleLogout} disabled={busy}>Sair</button>
          </>
        ) : (
          <>
            <h2 id="section-title">Entrar</h2>
            <p>Use uma conta provisionada no Firebase Authentication.</p>
            <form onSubmit={handleLogin}>
              <label htmlFor="email">E-mail</label>
              <input id="email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
              <label htmlFor="password">Senha</label>
              <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
              <button type="submit" disabled={busy}>{busy ? 'Entrando…' : 'Entrar'}</button>
            </form>
          </>
        )}
        {error && <p className="error" role="alert">{error}</p>}
      </section>
      <footer>LifeOS é um nome provisório. Esta é uma versão inicial, ainda incompleta.</footer>
    </main>
  )
}

export default App
