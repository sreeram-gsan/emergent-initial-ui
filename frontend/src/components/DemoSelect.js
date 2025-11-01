import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, BookOpen } from 'lucide-react';

const DemoSelect = () => {
  const navigate = useNavigate();

  return (
    <div className="hero-section" style={{ minHeight: '100vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h1 className="heading-hero" style={{ marginBottom: '1.5rem' }}>
          Choose Your Role
        </h1>
        <p className="body-large" style={{ marginBottom: '3rem', color: 'var(--text-secondary)' }}>
          Select how you'd like to experience Brilia
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <div 
            className="voice-card accent-purple hover-lift"
            onClick={() => navigate('/professor')}
            style={{ padding: '3rem 2rem', textAlign: 'center' }}
          >
            <GraduationCap size={48} style={{ margin: '0 auto 1.5rem', color: 'var(--accent-purple-400)' }} />
            <h3 className="heading-2" style={{ marginBottom: '1rem' }}>Professor Dashboard</h3>
            <p className="body-small" style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Upload course materials, view analytics, and understand student learning patterns
            </p>
            <button className="btn-primary" style={{ width: '100%' }}>
              Continue as Professor
            </button>
          </div>

          <div 
            className="voice-card accent-blue hover-lift"
            onClick={() => navigate('/student')}
            style={{ padding: '3rem 2rem', textAlign: 'center' }}
          >
            <BookOpen size={48} style={{ margin: '0 auto 1.5rem', color: 'var(--accent-blue-400)' }} />
            <h3 className="heading-2" style={{ marginBottom: '1rem' }}>Student Dashboard</h3>
            <p className="body-small" style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Ask questions, get personalized help, and master course concepts with AI support
            </p>
            <button className="btn-primary" style={{ width: '100%' }}>
              Continue as Student
            </button>
          </div>
        </div>

        <p className="caption" style={{ marginTop: '2rem', color: 'var(--text-muted)' }}>
          This is a demo. In production, role is determined by your university account.
        </p>
      </div>
    </div>
  );
};

export default DemoSelect;