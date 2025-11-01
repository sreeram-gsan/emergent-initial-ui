import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Brain, BarChart3, Upload, MessageSquare, Users, TrendingUp, BookOpen } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    // In real implementation, this will redirect to auth
    navigate('/demo-select');
  };

  return (
    <div>
      {/* Header */}
      <header className="header-nav">
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Brain size={28} strokeWidth={2} />
            <span className="heading-2" style={{ margin: 0 }}>Brilia.ai</span>
          </div>
          <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <button className="btn-secondary" onClick={handleGetStarted}>
              Sign In
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content" style={{ textAlign: 'center' }}>
          <div className="hero-announcement">
            <Sparkles size={14} />
            <span>Transforming University Education with AI</span>
          </div>
          
          <h1 className="heading-hero" style={{ marginBottom: '1.5rem' }}>
            The AI Teaching Assistant That Understands—and Helps Students Understand
          </h1>
          
          <p className="body-large" style={{ marginBottom: '2.5rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
            Brilia transforms how students learn in university classrooms. Unlike typical chatbots, Brilia doesn't just answer questions—it teaches, adapts, and helps students truly understand.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={handleGetStarted}>
              Get Started Free
            </button>
            <button className="btn-secondary" onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}>
              See How It Works
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '5rem 0', background: 'var(--bg-page)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="heading-1" style={{ marginBottom: '1rem' }}>Why Universities Choose Brilia</h2>
            <p className="body-large" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              Personalized AI teaching that scales across every course
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div className="voice-card accent-purple hover-lift">
              <MessageSquare size={32} style={{ marginBottom: '1rem', color: 'var(--accent-purple-400)' }} />
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>Adaptive Teaching</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                AI that explains concepts in multiple ways until students truly understand, adapting to individual learning styles.
              </p>
            </div>

            <div className="voice-card accent-blue hover-lift">
              <Brain size={32} style={{ marginBottom: '1rem', color: 'var(--accent-blue-400)' }} />
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>Personalized Learning</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                Remembers each student's questions and knowledge gaps, providing context-aware responses tailored to their journey.
              </p>
            </div>

            <div className="voice-card accent-orange hover-lift">
              <BookOpen size={32} style={{ marginBottom: '1rem', color: 'var(--accent-orange-400)' }} />
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>Course-Specific Context</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                Trained on your syllabus, lecture notes, and assignments - not generic knowledge, but your actual course content.
              </p>
            </div>

            <div className="voice-card accent-pink hover-lift">
              <BarChart3 size={32} style={{ marginBottom: '1rem', color: 'var(--text-primary)' }} />
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>Actionable Analytics</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                Professors see real-time insights into confusion trends, helping them tailor instruction for better outcomes.
              </p>
            </div>

            <div className="voice-card accent-green hover-lift">
              <Upload size={32} style={{ marginBottom: '1rem', color: 'var(--text-primary)' }} />
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>Seamless Integration</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                Works with Canvas, Moodle, Blackboard, and other LMS platforms. Upload materials and go live in minutes.
              </p>
            </div>

            <div className="voice-card accent-grey hover-lift">
              <Users size={32} style={{ marginBottom: '1rem', color: 'var(--text-primary)' }} />
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>Scales Instantly</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                From 20 to 200 students, Brilia provides instant, personalized support without additional TAs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" style={{ padding: '5rem 0', background: 'var(--bg-section)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="heading-1" style={{ marginBottom: '1rem' }}>How Brilia Works</h2>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              Three simple steps to transform your classroom
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '60px', 
                height: '60px', 
                borderRadius: '50%', 
                background: 'var(--text-primary)', 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1.5rem',
                fontSize: '1.5rem',
                fontWeight: '600'
              }}>
                1
              </div>
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>Professors Upload Materials</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                Upload lecture slides, syllabi, and assignments. Brilia learns your course content to provide accurate, context-aware responses.
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '60px', 
                height: '60px', 
                borderRadius: '50%', 
                background: 'var(--text-primary)', 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1.5rem',
                fontSize: '1.5rem',
                fontWeight: '600'
              }}>
                2
              </div>
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>Students Ask Questions</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                Students interact with Brilia 24/7, getting instant help with concepts. The AI adapts explanations until they understand.
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '60px', 
                height: '60px', 
                borderRadius: '50%', 
                background: 'var(--text-primary)', 
                color: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1.5rem',
                fontSize: '1.5rem',
                fontWeight: '600'
              }}>
                3
              </div>
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>Professors Get Insights</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                View analytics showing which concepts students struggle with, enabling you to adjust teaching strategies in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section style={{ padding: '5rem 0', background: 'var(--bg-page)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="heading-1" style={{ marginBottom: '1rem' }}>Perfect For</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div style={{ 
              background: 'var(--bg-card)', 
              padding: '2rem', 
              borderRadius: '0.75rem',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)'
            }}>
              <TrendingUp size={28} style={{ marginBottom: '1rem', color: 'var(--accent-purple-400)' }} />
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>Large Lecture Courses</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                Scale personalized support to hundreds of students without hiring additional TAs.
              </p>
            </div>

            <div style={{ 
              background: 'var(--bg-card)', 
              padding: '2rem', 
              borderRadius: '0.75rem',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)'
            }}>
              <Brain size={28} style={{ marginBottom: '1rem', color: 'var(--accent-blue-400)' }} />
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>STEM Subjects</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                Explain complex code, math, and problem-solving steps interactively with visual examples.
              </p>
            </div>

            <div style={{ 
              background: 'var(--bg-card)', 
              padding: '2rem', 
              borderRadius: '0.75rem',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)'
            }}>
              <Users size={28} style={{ marginBottom: '1rem', color: 'var(--accent-orange-400)' }} />
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>Online & Blended Learning</h3>
              <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                Enhance LMS tools with an AI tutor that provides 24/7 personalized support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '5rem 0', background: 'var(--gradient-hero-subtle)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="heading-1" style={{ marginBottom: '1rem' }}>Ready to Transform Your Classroom?</h2>
          <p className="body-large" style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Join universities already using Brilia to deliver personalized, AI-powered education at scale.
          </p>
          <button className="btn-primary" onClick={handleGetStarted}>
            Start Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        padding: '3rem 0', 
        background: 'var(--bg-page)', 
        borderTop: '1px solid var(--border-light)' 
      }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Brain size={24} strokeWidth={2} />
              <span className="heading-3" style={{ margin: 0 }}>Brilia.ai</span>
            </div>
            <p className="body-small" style={{ color: 'var(--text-muted)' }}>
              © 2025 Brilia. Transforming education with AI.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;