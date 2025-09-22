import React, { useState } from 'react';
import './projects.css';

// Import images from src/img
import posMain from './img/POS-main.png';
import posSs1 from './img/pos-ss1.png';
import posSs2 from './img/pos-ss2.png';
import posSs3 from './img/pos-ss3.png';
import posSs0 from './img/pos-ss0.png';
import posSs5 from './img/pos-ss5.png';
import posSs8 from './img/POS-ss8.png';
import posSs9 from './img/POS-ss9.png';
import posSs6 from './img/pos-ss6.png';

import apptotaMain from './img/apptota-main.png';
import apptotaSs1 from './img/apptota-ss1.png';
import apptotaSs2 from './img/apptota-ss2.png';
import apptotaSs3 from './img/apptota-ss3.png';
import apptotaSs4 from './img/apptota-ss4.png';
import apptotaSs5 from './img/apptota-ss5.png';
import apptotaSs6 from './img/apptota-ss6.png';

import metroMain from './img/metromart.png';
import metroSs1 from './img/metromart-ss1.png';
import metroSs2 from './img/metromart-ss2.png';
import metroSs3 from './img/metromart-ss3.png';
import metroSs4 from './img/metromart-ss4.png';
import metroSs5 from './img/metromart-ss5.png';
import metroSs6 from './img/metromart-ss6.png';

const projects = [
  {
    id: 1,
    title: 'Quick-Bill POS System',
    mainImage: posMain,
    description:
      'Quick-Bill is a simple POS (Point of Sale) system made for small businesses. It helps to print invoices, check past transactions, and create transaction reports.',
    functions: [
      'Printing invoices with company details',
      'Viewing and managing transactions',
      'Generating transaction reports',
      'Simply managing products and sales',
      'Easy checkout process',
      'Simple settings to add company name, address, and contact info',
    ],
    screenshots: [posSs1, posSs2, posSs3, posSs0, posSs5, posSs8, posSs9, posSs6],
    technologies: {
      frontend: ['HTML', 'CSS', 'JavaScript'],
      backend: ['PHP', 'MySQL'],
      pdfGeneration: ['FPDF (fpdf186)'],
    },
  },
  {
    id: 2,
    title: 'MetroMart Supermarket Landing Page',
    mainImage: metroMain,
    description:
      'A modern, well-designed landing page for MetroMart Supermarket, showcasing the interface for an e-commerce platform. The page includes sections like product categories, promotions, and contact information. This is a front-end-only interface, already hosted on metromartmakola.com.',
    functions: ['Responsive layout', 'Product category display', 'Promotions section', 'Contact information'],
    screenshots: [metroSs1, metroSs2, metroSs3, metroSs4, metroSs5, metroSs6],
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 3,
    title: 'Apptota Solutions Company Website',
    mainImage: apptotaMain,
    description:
      'A professional company website for Apptota Solutions, designed to showcase services, portfolio, and contact information. The website is responsive and reflects the brand’s modern identity. It is already live at apptota.com.',
    functions: ['Company introduction section', 'Services showcase', 'Contact form', 'User login option', 'Responsive layout'],
    screenshots: [apptotaSs1, apptotaSs2, apptotaSs3, apptotaSs4, apptotaSs5, apptotaSs6],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
  },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [fullscreenImage, setFullscreenImage] = useState(null);

  const closeModal = () => setSelectedProject(null);
  const closeImageModal = () => setFullscreenImage(null);

  return (
    <div className="projects-section">
      <h2 className="section-title">My Projects</h2>
      <p className="section-subtext">Click on any card to see more details</p>

      <div className="project-card-container">
        {projects.map((project) => (
          <div
            key={project.id}
            className="project-card"
            onClick={() => setSelectedProject(project)}
          >
            <img src={project.mainImage} alt={project.title} className="card-image" />
            <h3>{project.title}</h3>
          </div>
        ))}
      </div>

      {selectedProject && (
        <div className="project-modal-overlay" onClick={closeModal}>
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>
              ×
            </button>
            <h2 className="modal-heading">{selectedProject.title}</h2>
            <img src={selectedProject.mainImage} alt="Main" className="main-detail-image" />
            <p className="project-description">{selectedProject.description}</p>

            <h4>Functions:</h4>
            <ul>
              {selectedProject.functions.map((func, index) => (
                <li key={index}>{func}</li>
              ))}
            </ul>

            <h4>Screenshots:</h4>
            <div className="screenshot-gallery">
              {selectedProject.screenshots.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Screenshot ${index}`}
                  onClick={() => setFullscreenImage(img)}
                  className="screenshot-clickable"
                />
              ))}
            </div>

            <h4>Technologies Used:</h4>
            {Array.isArray(selectedProject.technologies) ? (
              <p>{selectedProject.technologies.join(', ')}</p>
            ) : (
              <div>
                <p><strong>Frontend:</strong> {selectedProject.technologies.frontend.join(', ')}</p>
                <p><strong>Backend:</strong> {selectedProject.technologies.backend.join(', ')}</p>
                <p><strong>PDF Generation:</strong> {selectedProject.technologies.pdfGeneration.join(', ')}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {fullscreenImage && (
        <div className="fullscreen-overlay" onClick={closeImageModal}>
          <div className="fullscreen-image-container" onClick={(e) => e.stopPropagation()}>
            <button className="fullscreen-close" onClick={closeImageModal}>
              ×
            </button>
            <img src={fullscreenImage} alt="Fullscreen" className="fullscreen-image" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
