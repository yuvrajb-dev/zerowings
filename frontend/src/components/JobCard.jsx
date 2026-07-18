import React from 'react';
import { MapPin, Clock, Briefcase, ArrowRight } from 'lucide-react';
import './JobCard.css';

const JobCard = ({ job }) => {
  return (
    <div className="job-card-wrapper">
      <div className="job-card-content">
        <div className="job-department">
          <Briefcase size={14} className="job-department-icon" />
          {job.department}
        </div>
        
        <h3 className="job-title">{job.title}</h3>
        
        <div className="job-meta-grid">
          <div className="job-meta-item">
            <MapPin size={16} className="job-meta-icon" />
            <span>{job.location}</span>
          </div>
          <div className="job-meta-item">
            <Clock size={16} className="job-meta-icon" />
            <span>{job.employmentType}</span>
          </div>
        </div>
        
        <p className="job-description">{job.description}</p>
        
        <a 
          href={job.googleFormLink} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="job-apply-btn"
        >
          Apply Now
          <ArrowRight size={18} className="job-apply-icon" />
        </a>
      </div>
    </div>
  );
};

export default JobCard;
