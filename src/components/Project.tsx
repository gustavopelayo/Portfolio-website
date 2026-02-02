import React from "react";
import webDevelopment from '../assets/images/projects/web-development.svg';
import dataAnalysis from '../assets/images/projects/data-analysis.svg';
import apiProject from '../assets/images/projects/api-project.svg';
import automation from '../assets/images/projects/automation.svg';
import cloudProject from '../assets/images/projects/cloud-project.svg';
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Projects</h1>
        <div className="projects-grid">
            <div className="project">
                <a href="https://github.com/gustavopelayo/platform-integration" target="_blank" rel="noreferrer"><img src={apiProject} className="zoom" alt="Platform integration system with API architecture" width="100%"/></a>
                <a href="https://github.com/gustavopelayo/platform-integration" target="_blank" rel="noreferrer"><h2>Platform Integration System</h2></a>
                <p>Core team member architecting integration between engagement and content systems at Coremedia. Engineered complex data workflows serving 100+ enterprise customers across fashion, retail, and government sectors.</p>
            </div>
            <div className="project">
                <a href="https://github.com/gustavopelayo/hr-communications-platform" target="_blank" rel="noreferrer"><img src={webDevelopment} className="zoom" alt="HR communications platform interface" width="100%"/></a>
                <a href="https://github.com/gustavopelayo/hr-communications-platform" target="_blank" rel="noreferrer"><h2>HR Communications Platform</h2></a>
                <p>Full-stack engineered and delivered enterprise-grade HR communications platform for US clients. Managed project from conception to deployment, including direct client communication and team mentoring.</p>
            </div>
            <div className="project">
                <a href="https://github.com/gustavopelayo/mpeg-dash-research" target="_blank" rel="noreferrer"><img src={dataAnalysis} className="zoom" alt="Network optimization research with data visualization" width="100%"/></a>
                <a href="https://github.com/gustavopelayo/mpeg-dash-research" target="_blank" rel="noreferrer"><h2>MPEG-DASH Network Optimization</h2></a>
                <p>Conducted research on network optimization for MPEG-DASH video streaming protocols. Analyzed performance of multimedia streaming systems using machine learning and predictive estimation techniques.</p>
            </div>
            <div className="project">
                <a href="https://github.com/gustavopelayo/ev-charging-platform" target="_blank" rel="noreferrer"><img src={automation} className="zoom" alt="Electric vehicle charging system platform" width="100%"/></a>
                <a href="https://github.com/gustavopelayo/ev-charging-platform" target="_blank" rel="noreferrer"><h2>EV Charging System Platform</h2></a>
                <p>Led web platform team within electric vehicle charging system project for INESC-TEC. Developed scalable solutions for electric vehicle infrastructure management and monitoring.</p>
            </div>
            <div className="project">
                <a href="https://github.com/gustavopelayo/monitoring-api" target="_blank" rel="noreferrer"><img src={cloudProject} className="zoom" alt="Service monitoring and status page system" width="100%"/></a>
                <a href="https://github.com/gustavopelayo/monitoring-api" target="_blank" rel="noreferrer"><h2>Service Monitoring & Status Page</h2></a>
                <p>Developed and launched company-wide status page and monitoring API for Codavel. Provides real-time visibility into service health for internal teams and customers using Python and PostgreSQL.</p>
            </div>
        </div>
    </div>
    );
}

export default Project;