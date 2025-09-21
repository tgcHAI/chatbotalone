import React, { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  text: string;
  sender: string;
  timestamp: Date;
}

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:3001";


  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (): Promise<void> => {
    if (inputText.trim() === '') return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'You',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.text
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.reply,
        sender: 'AI Assistant',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
      setError(null);
    } catch (err) {
      console.error('Error sending message:', err);
      setError('Failed to get response from AI. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter' && !isLoading) {
      handleSendMessage();
    }
  };

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  //Style Components
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: 'white'
    }}>
      <div style={{
        backgroundColor: '#3b82f6',
        color: 'white',
        padding: '1rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          textAlign: 'center'
        }}>AI Chat Room</h1>
      </div>

      {error && (
        <div style={{
          backgroundColor: '#fee',
          color: '#c00',
          padding: '0.5rem',
          textAlign: 'center',
          borderBottom: '1px solid #fcc'
        }}>
          {error}
        </div>
      )}

      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '1rem',
        backgroundColor: '#f8f9fa'
      }}>
        <div style={{
          maxWidth: '700px',
          margin: '0 auto'
        }}>
          {messages.length === 0 ? (
            <div style={{
              textAlign: 'center',
              color: '#666',
              marginTop: '40px'
            }}>
              <p>{isLoading ? 'Booting...' : 'Start a conversation with the AI assistant!'}</p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                style={{
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: message.sender === 'You' ? 'flex-end' : 'flex-start'
                }}
              >
                <div style={{
                  backgroundColor: message.sender === 'You' ? '#3b82f6' : '#e3f2fd',
                  color: message.sender === 'You' ? 'white' : '#333',
                  borderRadius: '8px',
                  padding: '12px',
                  maxWidth: '80%',
                  borderLeft: message.sender === 'You' ? 'none' : '4px solid #3b82f6'
                }}>
                  <div style={{
                    fontWeight: 'bold',
                    marginBottom: '4px',
                    color: message.sender === 'You' ? 'white' : '#1d4ed8'
                  }}>{message.sender}</div>
                  <div style={{
                    marginBottom: '8px'
                  }}>{message.text}</div>
                  <div style={{
                    fontSize: '0.8rem',
                    color: message.sender === 'You' ? '#c3dafe' : '#3b82f6'
                  }}>{formatTime(message.timestamp)}</div>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div style={{
        backgroundColor: 'white',
        borderTop: '1px solid #ddd',
        padding: '1rem'
      }}>
        <div style={{
          maxWidth: '700px',
          margin: '0 auto',
          display: 'flex',
          gap: '8px'
        }}>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message to the AI..."
            disabled={isLoading}
            style={{
              flex: 1,
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontSize: '1rem',
              outline: 'none',
              backgroundColor: isLoading ? '#f5f5f5' : 'white'
            }}
          />
          <button
            onClick={handleSendMessage}
            disabled={inputText.trim() === '' || isLoading}
            style={{
              backgroundColor: (inputText.trim() === '' || isLoading) ? '#93c5fd' : '#3b82f6',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: (inputText.trim() === '' || isLoading) ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.2s'
            }}
          >
            {isLoading ? 'Thinking...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;