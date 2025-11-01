import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Upload, BarChart3, BookOpen, LogOut, AlertCircle, TrendingUp, Users, MessageSquare } from 'lucide-react';
import { mockCourses, mockAnalytics } from '../mockData';

const ProfessorDashboard = () => {
  const navigate = useNavigate();
  const [selectedCourse, setSelectedCourse] = useState(mockCourses[0]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const analytics = mockAnalytics[selectedCourse.id] || {};

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setUploadedFiles(prev => [...prev, ...files.map(f => f.name)]);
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
                background: 'var(--accent-purple-400)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: '600'
              }}>
                SC
              </div>
              <span className="body-small">Dr. Sarah Chen</span>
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

      <div style={{ paddingTop: '80px' }}>
        {/* Course Selector */}
        <div style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border-light)', padding: '1.5rem 0' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h2 className="heading-2" style={{ marginBottom: '0.5rem' }}>{selectedCourse.name}</h2>
                <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
                  {selectedCourse.student_count} students enrolled • {selectedCourse.materials.length} materials uploaded
                </p>
              </div>
              <button 
                className="btn-primary"
                onClick={() => setShowUploadModal(true)}
              >
                <Upload size={18} style={{ marginRight: '0.5rem' }} />
                Upload Materials
              </button>
            </div>

            {/* Course Tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              {mockCourses.map(course => (
                <button
                  key={course.id}
                  onClick={() => setSelectedCourse(course)}
                  className={`btn-tag ${selectedCourse.id === course.id ? 'active' : ''}`}
                >
                  {course.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div style={{ padding: '2rem 0' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
              <div className="voice-card accent-purple">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                  <MessageSquare size={24} style={{ color: 'var(--accent-purple-400)' }} />
                  <span className="caption" style={{ textTransform: 'uppercase', color: 'var(--text-muted)' }}>Total Questions</span>
                </div>
                <p className="heading-1" style={{ marginBottom: '0.25rem' }}>{analytics.total_questions || 0}</p>
                <p className="caption" style={{ color: 'var(--text-secondary)' }}>+23% from last week</p>
              </div>

              <div className="voice-card accent-blue">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                  <Users size={24} style={{ color: 'var(--accent-blue-400)' }} />
                  <span className="caption" style={{ textTransform: 'uppercase', color: 'var(--text-muted)' }}>Active Students</span>
                </div>
                <p className="heading-1" style={{ marginBottom: '0.25rem' }}>{analytics.active_students || 0}</p>
                <p className="caption" style={{ color: 'var(--text-secondary)' }}>84% engagement rate</p>
              </div>

              <div className="voice-card accent-orange">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                  <TrendingUp size={24} style={{ color: 'var(--accent-orange-400)' }} />
                  <span className="caption" style={{ textTransform: 'uppercase', color: 'var(--text-muted)' }}>Avg Response Time</span>
                </div>
                <p className="heading-1" style={{ marginBottom: '0.25rem' }}>{analytics.avg_response_time || 'N/A'}</p>
                <p className="caption" style={{ color: 'var(--text-secondary)' }}>Instant AI responses</p>
              </div>

              <div className="voice-card accent-green">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                  <BookOpen size={24} style={{ color: 'var(--text-primary)' }} />
                  <span className="caption" style={{ textTransform: 'uppercase', color: 'var(--text-muted)' }}>Course Materials</span>
                </div>
                <p className="heading-1" style={{ marginBottom: '0.25rem' }}>{selectedCourse.materials.length}</p>
                <p className="caption" style={{ color: 'var(--text-secondary)' }}>Uploaded and indexed</p>
              </div>
            </div>

            {/* Confusion Trends */}
            <div style={{ marginBottom: '3rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <AlertCircle size={24} style={{ color: 'var(--text-primary)' }} />
                <h3 className="heading-2">Top Confusion Areas</h3>
              </div>
              <p className="body-small" style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Concepts where students are asking the most questions and struggling to understand
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {analytics.confusion_trends?.map((trend, index) => (
                  <div key={index} style={{
                    background: 'var(--bg-card)',
                    padding: '1.5rem',
                    borderRadius: '0.75rem',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                      <div style={{ flex: 1 }}>
                        <h4 className="heading-3" style={{ marginBottom: '0.5rem' }}>{trend.concept}</h4>
                        <p className="caption" style={{ color: 'var(--text-muted)' }}>
                          {trend.struggle_count} questions • {trend.percentage}% of students struggling
                        </p>
                      </div>
                      <div style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '2rem',
                        background: trend.percentage > 70 ? 'var(--accent-pink-200)' : 'var(--accent-orange-200)',
                        fontFamily: 'SF Mono, monospace',
                        fontSize: '0.75rem',
                        fontWeight: '500',
                        textTransform: 'uppercase'
                      }}>
                        {trend.percentage > 70 ? 'High Priority' : 'Medium Priority'}
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{
                        width: '100%',
                        height: '8px',
                        background: 'var(--bg-section)',
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${trend.percentage}%`,
                          height: '100%',
                          background: trend.percentage > 70 ? 'var(--accent-purple-400)' : 'var(--accent-orange-400)',
                          transition: 'width 0.3s ease'
                        }}></div>
                      </div>
                    </div>

                    {/* Recent Questions */}
                    <div>
                      <p className="body-small" style={{ fontWeight: '500', marginBottom: '0.75rem' }}>Recent student questions:</p>
                      <ul style={{ paddingLeft: '1.25rem', margin: 0 }}>
                        {trend.recent_questions.slice(0, 3).map((q, i) => (
                          <li key={i} className="body-small" style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                            "{q}"
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )) || (
                  <div style={{
                    background: 'var(--bg-card)',
                    padding: '3rem',
                    borderRadius: '0.75rem',
                    textAlign: 'center'
                  }}>
                    <BarChart3 size={48} style={{ margin: '0 auto 1rem', color: 'var(--text-muted)' }} />
                    <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                      No data available yet. Analytics will appear once students start using Brilia.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Student Progress */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <Users size={24} style={{ color: 'var(--text-primary)' }} />
                <h3 className="heading-2">Student Progress</h3>
              </div>

              <div style={{
                background: 'var(--bg-card)',
                borderRadius: '0.75rem',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)',
                overflow: 'hidden'
              }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-section)', borderBottom: '1px solid var(--border-light)' }}>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>
                        <span className="body-small" style={{ fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Student</span>
                      </th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>
                        <span className="body-small" style={{ fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Questions Asked</span>
                      </th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>
                        <span className="body-small" style={{ fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Topics Mastered</span>
                      </th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>
                        <span className="body-small" style={{ fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Understanding Score</span>
                      </th>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>
                        <span className="body-small" style={{ fontWeight: '600', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Last Active</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.student_progress?.map((student, index) => (
                      <tr key={index} style={{ borderBottom: '1px solid var(--border-light)' }}>
                        <td style={{ padding: '1rem' }}>
                          <span className="body-medium">{student.student_name}</span>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <span className="body-medium">{student.questions_asked}</span>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <span className="body-medium">{student.topics_mastered}</span>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{
                              flex: 1,
                              maxWidth: '100px',
                              height: '8px',
                              background: 'var(--bg-section)',
                              borderRadius: '4px',
                              overflow: 'hidden'
                            }}>
                              <div style={{
                                width: `${student.avg_understanding_score}%`,
                                height: '100%',
                                background: student.avg_understanding_score > 85 ? 'var(--accent-green-200)' : 'var(--accent-orange-200)'
                              }}></div>
                            </div>
                            <span className="body-small" style={{ fontWeight: '500' }}>{student.avg_understanding_score}%</span>
                          </div>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <span className="body-small" style={{ color: 'var(--text-secondary)' }}>{student.last_active}</span>
                        </td>
                      </tr>
                    )) || (
                      <tr>
                        <td colSpan="5" style={{ padding: '3rem', textAlign: 'center' }}>
                          <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                            No student activity yet
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '1rem'
        }} onClick={() => setShowUploadModal(false)}>
          <div style={{
            background: 'var(--bg-card)',
            borderRadius: '1rem',
            padding: '2rem',
            maxWidth: '600px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto'
          }} onClick={(e) => e.stopPropagation()}>
            <h3 className="heading-2" style={{ marginBottom: '1rem' }}>Upload Course Materials</h3>
            <p className="body-small" style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Upload lecture slides, syllabi, assignments, or any course materials. Brilia will index them to provide accurate, context-aware responses.
            </p>

            <div style={{
              border: '2px dashed var(--border-input)',
              borderRadius: '0.75rem',
              padding: '3rem 2rem',
              textAlign: 'center',
              marginBottom: '2rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => document.getElementById('file-upload').click()}
            >
              <Upload size={48} style={{ margin: '0 auto 1rem', color: 'var(--text-muted)' }} />
              <p className="body-medium" style={{ marginBottom: '0.5rem' }}>Drop files here or click to browse</p>
              <p className="caption" style={{ color: 'var(--text-muted)' }}>Supports PDF, DOCX, TXT, PPTX</p>
              <input
                id="file-upload"
                type="file"
                multiple
                accept=".pdf,.docx,.txt,.pptx"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
            </div>

            {uploadedFiles.length > 0 && (
              <div style={{ marginBottom: '2rem' }}>
                <p className="body-small" style={{ fontWeight: '500', marginBottom: '0.75rem' }}>Uploaded files:</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {uploadedFiles.map((file, index) => (
                    <div key={index} style={{
                      padding: '0.75rem 1rem',
                      background: 'var(--bg-section)',
                      borderRadius: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <BookOpen size={16} style={{ color: 'var(--text-muted)' }} />
                      <span className="body-small">{file}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button className="btn-secondary" onClick={() => setShowUploadModal(false)}>
                Cancel
              </button>
              <button className="btn-primary" onClick={() => {
                alert('Files uploaded successfully! (This is a mock - real implementation will process and index files)');
                setShowUploadModal(false);
                setUploadedFiles([]);
              }}>
                Upload & Index
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfessorDashboard;