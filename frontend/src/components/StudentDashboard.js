import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Send, BookOpen, LogOut, Sparkles } from 'lucide-react';
import { coursesAPI, chatAPI } from '../api';
import { useAuth } from '../AuthContext';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  // Load courses on mount
  useEffect(() => {
    loadCourses();
  }, []);

  // Load chat history when course changes
  useEffect(() => {
    if (selectedCourse) {
      loadChatHistory();
    }
  }, [selectedCourse]);

  const loadCourses = async () => {
    try {
      const response = await coursesAPI.getAll();
      setCourses(response.data);
      if (response.data.length > 0) {
        setSelectedCourse(response.data[0]);
      }
    } catch (error) {
      console.error('Failed to load courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadChatHistory = async () => {
    try {
      const response = await chatAPI.getHistory(selectedCourse.id);
      setMessages(response.data.messages || []);
    } catch (error) {
      console.error('Failed to load chat history:', error);
      setMessages([]);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      role: 'user',
      content: inputValue,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        role: 'assistant',
        content: simulateAIResponse(inputValue, selectedCourse.id),
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-page)' }}>
      {/* Header */}
      <header className="header-nav">
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Brain size={28} strokeWidth={2} />
            <span className="heading-2" style={{ margin: 0 }}>Brilia.ai</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '50%', 
                background: 'var(--accent-blue-400)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: '600'
              }}>
                AJ
              </div>
              <span className="body-small">Alex Johnson</span>
            </div>
            <button 
              className="btn-secondary" 
              onClick={() => navigate('/')}
              style={{ minHeight: '2.25rem', padding: '0.5rem 1rem' }}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      <div style={{ paddingTop: '80px', display: 'flex', height: 'calc(100vh - 80px)' }}>
        {/* Sidebar */}
        <aside style={{ 
          width: '280px', 
          background: 'var(--bg-card)', 
          borderRight: '1px solid var(--border-light)',
          padding: '1.5rem',
          overflowY: 'auto'
        }}>
          <h3 className="heading-3" style={{ marginBottom: '1rem' }}>My Courses</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {mockCourses.map(course => (
              <div
                key={course.id}
                onClick={() => setSelectedCourse(course)}
                style={{
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  background: selectedCourse.id === course.id ? 'var(--accent-blue-200)' : 'var(--bg-page)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  border: selectedCourse.id === course.id ? '2px solid var(--accent-blue-400)' : '2px solid transparent'
                }}
                className="hover-lift"
              >
                <div style={{ display: 'flex', alignItems: 'start', gap: '0.5rem' }}>
                  <BookOpen size={18} style={{ marginTop: '2px', color: 'var(--accent-blue-400)' }} />
                  <div>
                    <p className="body-small" style={{ fontWeight: '500', marginBottom: '0.25rem' }}>
                      {course.name}
                    </p>
                    <p className="caption" style={{ color: 'var(--text-muted)' }}>
                      {course.materials.length} materials
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Chat Area */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Course Header */}
          <div style={{ 
            padding: '1.5rem 2rem', 
            background: 'var(--bg-card)', 
            borderBottom: '1px solid var(--border-light)' 
          }}>
            <h2 className="heading-2" style={{ marginBottom: '0.5rem' }}>{selectedCourse.name}</h2>
            <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
              {selectedCourse.description}
            </p>
          </div>

          {/* Messages */}
          <div style={{ 
            flex: 1, 
            overflowY: 'auto', 
            padding: '2rem',
            background: 'var(--bg-page)'
          }}>
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
              {/* Welcome Message */}
              {messages.length === 0 && (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                  <Sparkles size={48} style={{ margin: '0 auto 1rem', color: 'var(--accent-blue-400)' }} />
                  <h3 className="heading-2" style={{ marginBottom: '1rem' }}>Ask me anything about {selectedCourse.name}</h3>
                  <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                    I'm here to help you understand concepts, clarify doubts, and learn at your own pace.
                  </p>
                </div>
              )}

              {/* Message List */}
              {messages.map((message, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
                    marginBottom: '1.5rem'
                  }}
                >
                  <div style={{
                    maxWidth: '70%',
                    padding: '1rem 1.25rem',
                    borderRadius: '1rem',
                    background: message.role === 'user' ? 'var(--text-primary)' : 'var(--bg-card)',
                    color: message.role === 'user' ? 'white' : 'var(--text-primary)',
                    boxShadow: message.role === 'assistant' ? '0 2px 6px rgba(0, 0, 0, 0.03)' : 'none'
                  }}>
                    <p className="body-medium" style={{ 
                      whiteSpace: 'pre-wrap',
                      color: message.role === 'user' ? 'white' : 'var(--text-primary)'
                    }}>
                      {message.content}
                    </p>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '1.5rem' }}>
                  <div style={{
                    padding: '1rem 1.25rem',
                    borderRadius: '1rem',
                    background: 'var(--bg-card)',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)'
                  }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-blue-400)', animation: 'pulse 1.5s infinite' }}></div>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-blue-400)', animation: 'pulse 1.5s infinite 0.2s' }}></div>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-blue-400)', animation: 'pulse 1.5s infinite 0.4s' }}></div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
          <div style={{ 
            padding: '1.5rem 2rem', 
            background: 'var(--bg-card)', 
            borderTop: '1px solid var(--border-light)' 
          }}>
            <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
              <textarea
                className="textarea-field"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask a question about the course..."
                rows="3"
                style={{ 
                  minHeight: '60px',
                  maxHeight: '150px',
                  resize: 'none'
                }}
              />
              <button
                className="btn-primary"
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                style={{ 
                  minWidth: '120px',
                  opacity: inputValue.trim() ? 1 : 0.5
                }}
              >
                <Send size={18} style={{ marginRight: '0.5rem' }} />
                Send
              </button>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default StudentDashboard;