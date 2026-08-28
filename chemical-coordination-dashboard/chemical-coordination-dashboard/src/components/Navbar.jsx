import React from 'react';

export default function Navbar({ currentView, navigateTo }) {
  return (
    <nav className="cell-nav">
      <button className="cell-nav-back" onClick={() => navigateTo('dashboard')}>
        &larr; Back to Dashboard
      </button>
      <div className="cell-nav-links">
        <button
          className={`cell-nav-link ${currentView === 'connectomics' ? 'active' : ''}`}
          onClick={() => navigateTo('connectomics')}
        >
          &#x1F9E0; Connectomics
        </button>
        <button
          className={`cell-nav-link ${currentView === 'intro' ? 'active' : ''}`}
          onClick={() => navigateTo('intro')}
        >
          &#x1F31F; Intro
        </button>
        <button
          className={`cell-nav-link ${currentView === 'terminology' ? 'active' : ''}`}
          onClick={() => navigateTo('terminology')}
        >
          &#x1F4D6; Terminology
        </button>
        <button
          className={`cell-nav-link ${currentView === 'skills' ? 'active' : ''}`}
          onClick={() => navigateTo('skills')}
        >
          &#x1F3AF; Skills
        </button>
        <button
          className={`cell-nav-link ${currentView === 'exam-edge' ? 'active' : ''}`}
          onClick={() => navigateTo('exam-edge')}
        >
          &#x26A1; Exam Edge
        </button>
      </div>
    </nav>
  );
}