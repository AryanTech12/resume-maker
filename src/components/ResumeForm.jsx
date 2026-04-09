import React from 'react';

function ResumeForm({ resumeData, setResumeData }) {
  
  // Helper function to update personal info without replacing the whole object
  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setResumeData({
      ...resumeData,
      personalInfo: {
        ...resumeData.personalInfo,
        [name]: value
      }
    });
  };

  // Helper function to update the generic skills string
  const handleSkillsChange = (e) => {
    setResumeData({
      ...resumeData,
      skills: e.target.value
    });
  };

  return (
    <div className="resume-form-container">
      
      {/* --- Personal Details Section --- */}
      <div className="form-section" style={{ marginBottom: '2rem' }}>
        <h2 className="section-title">Personal Details</h2>
        
        <label>Full Name</label>
        <input 
          type="text" 
          name="fullName"
          className="input-field" 
          placeholder="e.g. John Doe"
          value={resumeData.personalInfo.fullName}
          onChange={handlePersonalInfoChange}
        />

        <label>Email Address</label>
        <input 
          type="email" 
          name="email"
          className="input-field" 
          placeholder="e.g. john@example.com"
          value={resumeData.personalInfo.email}
          onChange={handlePersonalInfoChange}
        />

        <label>Phone Number</label>
        <input 
          type="tel" 
          name="phone"
          className="input-field" 
          placeholder="e.g. +1 234 567 890"
          value={resumeData.personalInfo.phone}
          onChange={handlePersonalInfoChange}
        />

        <label>Address</label>
        <input 
          type="text" 
          name="address"
          className="input-field" 
          placeholder="e.g. New York, USA"
          value={resumeData.personalInfo.address}
          onChange={handlePersonalInfoChange}
        />

        <label>Professional Summary</label>
        <textarea 
          name="summary"
          className="input-field" 
          rows="4"
          placeholder="Write a short summary about your professional background..."
          value={resumeData.personalInfo.summary}
          onChange={handlePersonalInfoChange}
        ></textarea>
      </div>

      {/* --- Skills Section --- */}
      <div className="form-section">
        <h2 className="section-title">Skills</h2>
        <label>List your skills (comma separated)</label>
        <textarea 
          className="input-field" 
          rows="3"
          placeholder="e.g. JavaScript, React, Node.js, Project Management"
          value={resumeData.skills}
          onChange={handleSkillsChange}
        ></textarea>
      </div>

    </div>
  );
}

export default ResumeForm;
