import React, { useState } from 'react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { api } from '../api'
import { useAuth } from '../state/auth'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const auth = useAuth()
  const nav = useNavigate()

  async function onLogin() {
    setErr('')
    try {
      const res = await api('/auth/login', { email, password }, null)
      auth.setSession({ jwt: res.access_token, email })
      nav('/app/chat')
    } catch (e) {
      setErr(e.message || 'Login failed')
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 text-sm text-orkio-300/80">
        Use any email & password (MVP auth). We'll harden this later.
      </div>
      <Card className="max-w-md">
        <div className="text-lg font-bold">Sign in</div>
        <div className="mt-4 space-y-3">
          <input className="w-full rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
            placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="w-full rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
            placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          {err && <div className="text-sm text-orkio-red">{err}</div>}
          <Button className="w-full" onClick={onLogin}>Enter</Button>
        </div>
      </Card>
    </div>
  )
}
