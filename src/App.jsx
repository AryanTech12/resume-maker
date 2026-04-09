import { useState } from 'react'
import './App.css'
import ResumeForm from './components/ResumeForm'
import ResumePreview from './components/ResumePreview' // <-- Imported our Preview Component

function App() {
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: ''
  })

  return (
    <div className="app-container">
      {/* Left Side: The Form */}
      <div className="left-panel no-print">
        <header className="app-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 className="app-title">Resume Maker</h1>
            <p className="app-subtitle">Fill in your details to generate a beautiful resume.</p>
          </div>
          <button 
            onClick={() => window.print()} 
            style={{
              backgroundColor: 'var(--primary)',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              fontWeight: '600',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            Download PDF
          </button>
        </header>
        
        <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
      </div>

      {/* Right Side: The Live Preview */}
      <div className="right-panel">
        {/* We pass the EXACT SAME state to the Preview Component */}
        <ResumePreview resumeData={resumeData} />
      </div>
    </div>
  )
}

export default App
