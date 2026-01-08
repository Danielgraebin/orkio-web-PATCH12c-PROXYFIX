import React, { useState } from 'react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { api } from '../api'
import { useAuth } from '../state/auth'

export default function UserChat() {
  const { jwt } = useAuth()
  const [threadId, setThreadId] = useState('')
  const [text, setText] = useState('')
  const [log, setLog] = useState([])

  const push = (m) => setLog(prev => [...prev, m])

  async function createThread() {
    try {
      const r = await api('/agents/threads', {}, jwt)
      setThreadId(r.thread_id)
      push(`Thread created: ${r.thread_id}`)
    } catch (e) {
      push(`Thread error: ${e.message}`)
    }
  }

  async function send() {
    const msg = text.trim()
    if (!msg) return
    if (!threadId) {
      push('Create a thread first.')
      return
    }
    setText('')
    push(`You: ${msg}`)
    try {
      const r = await api('/agents/messages', { thread_id: threadId, content: msg }, jwt)
      push(`Orkio: ${r.answer || ''}`)
    } catch (e) {
      push(`Chat error: ${e.message}`)
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">Chat</div>
            <div className="text-xs text-orkio-300/80">Threads keep context separated (like a “New chat”).</div>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={createThread} disabled={!jwt}>New thread</Button>
            {threadId && <span className="text-xs text-orkio-300/80">{threadId}</span>}
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <input
            className="flex-1 rounded-xl border border-white/10 bg-orkio-900 px-3 py-2 text-sm"
            placeholder="Type your message…"
            value={text}
            onChange={e=>setText(e.target.value)}
            onKeyDown={(e)=>{ if(e.key==='Enter') send() }}
            disabled={!jwt}
          />
          <Button onClick={send} disabled={!jwt}>Send</Button>
        </div>
      </Card>

      <Card>
        <div className="text-sm font-semibold">Conversation</div>
        <pre className="mt-3 min-h-[240px] whitespace-pre-wrap text-sm text-orkio-200/90">
{log.join('\n')}
        </pre>
      </Card>
    </div>
  )
}
