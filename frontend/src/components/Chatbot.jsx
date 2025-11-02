import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Chatbot.css';

const Chatbot = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const subject = location.state?.subject || 'Assistant';

  const [messages, setMessages] = useState([
    { text: `Hello! I'm your ${subject}. How can I help you today?`, sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [teachingStyle, setTeachingStyle] = useState('friendly');
  const [responseLength, setResponseLength] = useState('medium');
  const [isLoading, setIsLoading] = useState(false);

  const generatePrompt = (userQuery, style, length) => {
    const styleDescriptions = {
      'friendly': 'warm, approachable, and supportive',
      'experienced tutor': 'knowledgeable, patient, and structured',
      'funny': 'humorous, light-hearted, and engaging',
      'clearly': 'concise, straightforward, and easy to understand'
    };

    const lengthDescriptions = {
      'very short': '1-2 sentences',
      'short': '3-5 sentences',
      'medium': '6-10 sentences',
      'long': '11-15 sentences',
      'very long': '16+ sentences'
    };

    return `You are a ${subject} assistant. Respond in a ${styleDescriptions[style]} manner. Keep your response to approximately ${lengthDescriptions[length]}.

User query: ${userQuery}

Provide a helpful, accurate response that matches the specified teaching style and length.`;
  };

  const callOllamaAPI = async (prompt) => {
    try {
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llava:latest', // Using Llava model as requested
          prompt: prompt,
          stream: false
        })
      });

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Ollama server not running or model not found. Please:\n1. Install Ollama from https://ollama.ai/\n2. Run "ollama serve" to start the server\n3. Pull the llava model with "ollama pull llava"');
        } else {
          throw new Error(`Ollama API request failed: ${response.status} ${response.statusText}`);
        }
      }

      const data = await response.json();
      if (!data.response) {
        throw new Error('Invalid response format from Ollama API');
      }

      return data.response;
    } catch (error) {
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Cannot connect to Ollama server. Make sure Ollama is running on http://localhost:11434');
      }
      throw error;
    }
  };

  const handleSend = async () => {
    if (input.trim() && !isLoading) {
      const userMessage = input.trim();
      setMessages(prev => [...prev, { text: userMessage, sender: 'user' }]);
      setInput('');
      setIsLoading(true);

      try {
        const prompt = generatePrompt(userMessage, teachingStyle, responseLength);
        const botResponse = await callOllamaAPI(prompt);
        setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
      } catch (error) {
        console.error('Error calling Ollama API:', error);
        setMessages(prev => [...prev, {
          text: `Sorry, I encountered an error: ${error.message}. Please try again.`,
          sender: 'bot'
        }]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      handleSend();
    }
  };

  const handleClose = () => {
    navigate('/');
  };

  return (
    <div className="chatbot-fullpage">
      <div className="chatbot-header">
        <h2>{subject}</h2>
        <button onClick={handleClose} className="close-btn">×</button>
      </div>
      <div className="chatbot-settings">
        <div className="setting-group">
          <label>Teaching Style:</label>
          <select value={teachingStyle} onChange={(e) => setTeachingStyle(e.target.value)}>
            <option value="friendly">Friendly</option>
            <option value="experienced tutor">Experienced Tutor</option>
            <option value="funny">Funny</option>
            <option value="clearly">Clearly</option>
          </select>
        </div>
        <div className="setting-group">
          <label>Response Length:</label>
          <select value={responseLength} onChange={(e) => setResponseLength(e.target.value)}>
            <option value="very short">Very Short</option>
            <option value="short">Short</option>
            <option value="medium">Medium</option>
            <option value="long">Long</option>
            <option value="very long">Very Long</option>
          </select>
        </div>
      </div>
      <div className="chatbot-messages">
        {messages.map((msg, index) => (
          <motion.div
            key={index}
            className={`message ${msg.sender}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <p>{msg.text}</p>
          </motion.div>
        ))}
        {isLoading && (
          <motion.div
            className="message bot"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p>Thinking...</p>
          </motion.div>
        )}
      </div>
      <div className="chatbot-input-area">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message..."
          disabled={isLoading}
        />
        <button onClick={handleSend} disabled={isLoading}>
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
