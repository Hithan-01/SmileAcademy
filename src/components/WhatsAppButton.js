import React, { useState } from 'react';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      // Aquí puedes integrar con tu backend o servicio de chat
      console.log('Mensaje enviado:', message);
      setMessage('');
    }
  };

  return (
    <>
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-content">
              <svg width="24" height="24" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                <path fill="white" d="M16 0C7.164 0 0 7.164 0 16c0 2.812.735 5.455 2.016 7.75L0 32l8.438-2.016A15.916 15.916 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0zm0 29.5c-2.422 0-4.758-.656-6.813-1.875l-.5-.281-4.875 1.156 1.156-4.625-.313-.531A13.41 13.41 0 012.5 16C2.5 8.547 8.547 2.5 16 2.5S29.5 8.547 29.5 16 23.453 29.5 16 29.5z"/>
                <path fill="white" d="M23.547 19.547c-.375-.188-2.219-1.094-2.562-1.219-.344-.125-.594-.188-.844.188-.25.375-.969 1.219-1.188 1.469-.219.25-.438.281-.813.094-.375-.188-1.594-.594-3.031-1.875-1.125-1-1.875-2.219-2.094-2.594-.219-.375-.031-.594.156-.781.156-.156.375-.406.562-.594.188-.188.25-.313.375-.531.125-.219.063-.438-.031-.594-.094-.156-.844-2.031-1.156-2.781-.313-.719-.625-.625-.844-.625-.219 0-.469-.031-.719-.031-.25 0-.656.094-.969.469-.313.375-1.219 1.188-1.219 2.906s1.25 3.375 1.438 3.594c.188.219 2.625 4.031 6.375 5.656 2.344 1.031 3.281 1.031 4.469.875 1.188-.156 2.219-.906 2.531-1.781.313-.875.313-1.625.219-1.781-.094-.156-.344-.25-.719-.406z"/>
              </svg>
              <span>¡Vamos a chatear!</span>
            </div>
            <button className="chat-close" onClick={handleClick}>×</button>
          </div>
          <div className="chat-body">
            <div className="chat-message-received">
              <p>Déjanos un mensaje y te responderemos tan pronto como podamos</p>
              <span className="chat-time">9:13 PM</span>
            </div>
          </div>
          <div className="chat-footer">
            <input
              type="text"
              placeholder="Escribe tu mensaje..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button onClick={handleSendMessage}>➤</button>
          </div>
        </div>
      )}
      
      <div className="whatsapp-button" onClick={handleClick}>
        <svg 
          viewBox="0 0 32 32" 
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
        >
          <path 
            fill="white" 
            d="M16 0C7.164 0 0 7.164 0 16c0 2.812.735 5.455 2.016 7.75L0 32l8.438-2.016A15.916 15.916 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0zm0 29.5c-2.422 0-4.758-.656-6.813-1.875l-.5-.281-4.875 1.156 1.156-4.625-.313-.531A13.41 13.41 0 012.5 16C2.5 8.547 8.547 2.5 16 2.5S29.5 8.547 29.5 16 23.453 29.5 16 29.5z"
          />
          <path 
            fill="white" 
            d="M23.547 19.547c-.375-.188-2.219-1.094-2.562-1.219-.344-.125-.594-.188-.844.188-.25.375-.969 1.219-1.188 1.469-.219.25-.438.281-.813.094-.375-.188-1.594-.594-3.031-1.875-1.125-1-1.875-2.219-2.094-2.594-.219-.375-.031-.594.156-.781.156-.156.375-.406.562-.594.188-.188.25-.313.375-.531.125-.219.063-.438-.031-.594-.094-.156-.844-2.031-1.156-2.781-.313-.719-.625-.625-.844-.625-.219 0-.469-.031-.719-.031-.25 0-.656.094-.969.469-.313.375-1.219 1.188-1.219 2.906s1.25 3.375 1.438 3.594c.188.219 2.625 4.031 6.375 5.656 2.344 1.031 3.281 1.031 4.469.875 1.188-.156 2.219-.906 2.531-1.781.313-.875.313-1.625.219-1.781-.094-.156-.344-.25-.719-.406z"
          />
        </svg>
      </div>
    </>
  );
};

export default WhatsAppButton;
