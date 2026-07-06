"use client";
import React, { useState, useRef, useEffect } from 'react';
import styles from './AIChat.module.css';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'ai', content: 'Hello! I am Nexus AI. I have analyzed the City Intelligence Hub data. Ask me anything about traffic, energy load, or air quality.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      // Call our Next.js API route (which will mock Vertex AI for now)
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.content })
      });
      const data = await res.json();
      
      const aiMessage: Message = { id: (Date.now() + 1).toString(), role: 'ai', content: data.reply };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', content: 'Error communicating with AI.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <button 
        className={`${styles.chatToggle} ${isOpen ? styles.hidden : ''}`} 
        onClick={() => setIsOpen(true)}
      >
        ✨ Ask AI
      </button>

      <div className={`${styles.chatWindow} ${isOpen ? styles.open : ''} glass-panel`}>
        <div className={styles.chatHeader}>
          <div className={styles.headerTitle}>
            <span className={styles.aiIcon}>✨</span>
            Nexus AI Assistant
          </div>
          <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>×</button>
        </div>

        <div className={styles.messageList}>
          {messages.map(msg => (
            <div key={msg.id} className={`${styles.messageWrapper} ${msg.role === 'user' ? styles.userWrapper : styles.aiWrapper}`}>
              <div className={`${styles.message} ${msg.role === 'user' ? styles.userMsg : styles.aiMsg}`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className={`${styles.messageWrapper} ${styles.aiWrapper}`}>
              <div className={`${styles.message} ${styles.aiMsg} ${styles.typing}`}>
                <span className={styles.dot}></span>
                <span className={styles.dot}></span>
                <span className={styles.dot}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className={styles.inputArea} onSubmit={handleSend}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about anomaly in Sector 4..." 
            className={styles.chatInput}
          />
          <button type="submit" className={styles.sendBtn} disabled={!input.trim() || isTyping}>
            Send
          </button>
        </form>
      </div>
    </>
  );
}
