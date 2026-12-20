import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/chatbot.css';

const SUGGESTIONS = [
    'Where can I see the events?',
    'Tell me about the 7th Alumni Reunion',
    'How can I contact the alumni office?',
    'What is the Alumni Association?',
];

function ChatBot() {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState([
        { from: 'bot', text: 'Hello! Ask me anything about the UET Taxila Alumni Association, or tell me what you want to find on this website.', links: [] },
    ]);
    const bottomRef = useRef(null);

    // Scroll to the newest message
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, open]);

    async function send(text) {
        const question = text.trim();
        if (!question || loading) return;

        setMessages((old) => [...old, { from: 'user', text: question }]);
        setInput('');
        setLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: question }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Error');
            setMessages((old) => [...old, { from: 'bot', text: data.reply, links: data.links }]);
        } catch (error) {
            setMessages((old) => [...old, { from: 'bot', text: error.message || 'Sorry, something went wrong.', links: [] }]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            {open && (
                <div className="chat-window">
                    <div className="chat-header">
                        <span>Alumni Assistant</span>
                        <button onClick={() => setOpen(false)} aria-label="Close chat">&times;</button>
                    </div>

                    <div className="chat-messages">
                        {messages.map((message, index) => (
                            <div key={index} className={`chat-message ${message.from}`}>
                                {/* Plain text only (React escapes it), never HTML */}
                                {message.text}
                                {message.links && message.links.length > 0 && (
                                    <div className="chat-links">
                                        {message.links.map((link) => (
                                            <Link key={link.path + link.title} to={link.path} onClick={() => setOpen(false)}>
                                                {link.title}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        {messages.length === 1 && (
                            <div className="chat-suggestions">
                                {SUGGESTIONS.map((s) => (
                                    <button key={s} onClick={() => send(s)}>{s}</button>
                                ))}
                            </div>
                        )}
                        {loading && <div className="chat-message bot">Typing...</div>}
                        <div ref={bottomRef}></div>
                    </div>

                    <form className="chat-form" onSubmit={(e) => { e.preventDefault(); send(input); }}>
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your question..."
                            maxLength={300}
                        />
                        <button type="submit" disabled={loading || !input.trim()}>Send</button>
                    </form>
                </div>
            )}

            <button className="chat-button" onClick={() => setOpen(!open)} aria-label="Open chat">
                <i className={open ? 'fa fa-times' : 'fa fa-comments'}></i>
            </button>
        </>
    );
}

export default ChatBot;