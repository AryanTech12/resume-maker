import React from 'react';

function ResumePreview({ resumeData }) {
  const { personalInfo, skills } = resumeData;

  // Split comma separated skills into an array
  const skillsArray = skills.split(',').map(skill => skill.trim()).filter(Boolean);

  return (
    <div className="resume-document print-only" style={{
      width: '100%', 
      maxWidth: '800px', 
      minHeight: '1056px', /* Approx 11 inches for US Letter / A4 aspect ratio */
      backgroundColor: 'white', 
      padding: '3rem', 
      boxShadow: 'var(--shadow-lg)', 
      borderRadius: 'var(--radius-sm)',
      color: '#333'
    }}>
      
      {/* Header: Name and Contact */}
      <header style={{ borderBottom: '2px solid var(--primary)', paddingBottom: '1rem', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        
        <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem', flexWrap: 'wrap' }}>
          {personalInfo.email && <span>📧 {personalInfo.email}</span>}
          {personalInfo.phone && <span>📱 {personalInfo.phone}</span>}
          {personalInfo.address && <span>📍 {personalInfo.address}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Professional Summary</h2>
          <p style={{ lineHeight: '1.6' }}>{personalInfo.summary}</p>
        </section>
      )}

      {/* Skills */}
      {skillsArray.length > 0 && (
        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Skills & Expertise</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {skillsArray.map((skill, index) => (
              <span key={index} style={{ 
                backgroundColor: 'var(--bg-color)', 
                padding: '0.4rem 0.8rem', 
                borderRadius: '4px',
                fontSize: '0.9rem',
                fontWeight: '500'
              }}>
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}
      
      {/* If nothing is filled yet, show a gentle placeholder */}
      {!personalInfo.fullName && !personalInfo.summary && skillsArray.length === 0 && (
        <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--border)' }}>
          <h2>Start typing on the left to see your resume here!</h2>
        </div>
      )}

    </div>
  );
}

export default ResumePreview;
