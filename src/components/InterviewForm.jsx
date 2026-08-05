import { useState } from 'react';

export default function InterviewForm({ onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    fullName: '',
    role: '',
    experience: '',
    skills: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="card form-container">
      <h2>Your Professional Profile</h2>
      <div className="input-group">
        <label>Candidate Name</label>
        <input required type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="e.g. Jane Doe" />
      </div>
      <div className="input-group">
        <label>Target Role</label>
        <input required type="text" name="role" value={formData.role} onChange={handleChange} placeholder="e.g. Frontend Developer" />
      </div>
      <div className="input-group">
        <label>Years of Industry Experience</label>
        <input required type="number" name="experience" value={formData.experience} onChange={handleChange} placeholder="e.g. 2" />
      </div>
      <div className="input-group">
        <label>Core Technical Skills</label>
        <input required type="text" name="skills" value={formData.skills} onChange={handleChange} placeholder="e.g. React, CSS, Node.js" />
      </div>
      <button type="submit" disabled={isLoading} className="primary-btn">
        {isLoading ? 'Crafting Questions...' : 'Generate Personalized Interview Questions'}
      </button>
    </form>
  );
}