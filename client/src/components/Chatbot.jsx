import { useEffect, useRef, useState } from 'react';
import Icon from './ui/Icon';
import { sendChatMessage } from '../api/chat';
import { LANGUAGES } from '../data/content';

function getSessionId() {
  let id = sessionStorage.getItem('agrilens_chat_session');
  if (!id) {
    id = `sess_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    sessionStorage.setItem('agrilens_chat_session', id);
  }
  return id;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm your AgriLens assistant. Ask me about disease, weather, irrigation, or market prices." },
  ]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('en');
  const [sending, setSending] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, open]);

  async function handleSend(text) {
    const value = (text ?? input).trim();
    if (!value || sending) return;
    setMessages((m) => [...m, { role: 'user', content: value }]);
    setInput('');
    setSending(true);
    try {
      const data = await sendChatMessage({ message: value, sessionId: getSessionId(), language });
      setMessages((m) => [...m, { role: 'assistant', content: data.reply, toolsUsed: data.toolsUsed || [] }]);
      setSuggestions(data.suggestedQuestions || []);
    } catch {
      setMessages((m) => [...m, { role: 'assistant', content: 'Sorry, I could not reach the assistant service. Please try again.' }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      {open && (
        <div className="chat-panel">
          <div className="flex-between">
            <strong style={{ fontFamily: 'var(--font-label)', fontSize: 14 }}>AgriLens Assistant</strong>
            <select value={language} onChange={(e) => setLanguage(e.target.value)} style={{ padding: '4px 8px', fontSize: 12, borderRadius: 8 }}>
              {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
          </div>
          <div className="chat-log" ref={logRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chat-bubble ${m.role === 'user' ? 'user' : 'bot'}`}>
                {m.content}
                {m.toolsUsed?.length > 0 && (
                  <div style={{ marginTop: 6, fontSize: '0.72rem', opacity: 0.7 }}>
                    Checked: {[...new Set(m.toolsUsed)].map((t) => t.replace(/_/g, ' ')).join(', ')}
                  </div>
                )}
              </div>
            ))}
            {sending && <div className="chat-bubble bot">Thinking…</div>}
          </div>
          {suggestions.length > 0 && (
            <div className="flex gap-8" style={{ flexWrap: 'wrap', marginBottom: 10 }}>
              {suggestions.slice(0, 3).map((s) => (
                <button key={s} className="chip" onClick={() => handleSend(s)}>{s}</button>
              ))}
            </div>
          )}
          <div className="flex gap-8">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a question…"
              style={{ flex: 1 }}
            />
            <button className="btn btn-primary btn-sm" onClick={() => handleSend()} disabled={sending} aria-label="Send message">
              <Icon name="send" size={14} />
            </button>
          </div>
        </div>
      )}
      <button id="chat-fab" onClick={() => setOpen((o) => !o)} aria-label="Toggle AgriLens assistant">
        <Icon name={open ? 'close' : 'assistant'} size={24} />
      </button>
    </>
  );
}
