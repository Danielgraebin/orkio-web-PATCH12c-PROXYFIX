import React, { createContext, useContext, useMemo, useState } from 'react'

const Ctx = createContext(null)

export function AuthProvider({ children }) {
  const [jwt, setJwt] = useState(() => localStorage.getItem('orkio_jwt') || '')
  const [email, setEmail] = useState(() => localStorage.getItem('orkio_email') || '')

  const value = useMemo(() => ({
    jwt,
    email,
    setSession: ({ jwt, email }) => {
      setJwt(jwt)
      setEmail(email || '')
      localStorage.setItem('orkio_jwt', jwt || '')
      localStorage.setItem('orkio_email', email || '')
    },
    clear: () => {
      setJwt('')
      setEmail('')
      localStorage.removeItem('orkio_jwt')
      localStorage.removeItem('orkio_email')
    }
  }), [jwt, email])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAuth() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useAuth must be used within AuthProvider')
  return v
}
