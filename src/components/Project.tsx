import React from "react";
import aiMlProject from '../assets/images/projects/ai-ml-project.svg';
import webDevelopment from '../assets/images/projects/web-development.svg';
import dataAnalysis from '../assets/images/projects/data-analysis.svg';
import softwareEngineering from '../assets/images/projects/software-engineering.svg';
import mobileApp from '../assets/images/projects/mobile-app.svg';
import apiProject from '../assets/images/projects/api-project.svg';
import databaseProject from '../assets/images/projects/database-project.svg';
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
            <div className="project">
                <a href="https://github.com/gustavopelayo/api-gateway-service" target="_blank" rel="noreferrer"><img src={apiProject} className="zoom" alt="API architecture with REST, GraphQL and WebSocket connections" width="100%"/></a>
                <a href="https://github.com/gustavopelayo/api-gateway-service" target="_blank" rel="noreferrer"><h2>Enterprise API Gateway</h2></a>
                <p>Built comprehensive API gateway using Express.js and GraphQL. Handles authentication, rate limiting, and service orchestration for multiple client applications.</p>
            </div>
            <div className="project">
                <a href="https://github.com/gustavopelayo/database-optimization-tool" target="_blank" rel="noreferrer"><img src={databaseProject} className="zoom" alt="Database management interface with SQL query optimization" width="100%"/></a>
                <a href="https://github.com/gustavopelayo/database-optimization-tool" target="_blank" rel="noreferrer"><h2>Database Performance Optimizer</h2></a>
                <p>Created automated database optimization tool using Python and SQL. Analyzes query performance and provides recommendations, resulting in 60% faster query execution.</p>
            </div>
            <div className="project">
                <a href="https://github.com/gustavopelayo/workflow-automation" target="_blank" rel="noreferrer"><img src={automation} className="zoom" alt="Automation workflow with process optimization gears" width="100%"/></a>
                <a href="https://github.com/gustavopelayo/workflow-automation" target="_blank" rel="noreferrer"><h2>Process Automation Suite</h2></a>
                <p>Developed comprehensive workflow automation platform using Python and Selenium. Automates repetitive tasks and business processes, saving 20+ hours weekly.</p>
            </div>
            <div className="project">
                <a href="https://github.com/gustavopelayo/cloud-infrastructure" target="_blank" rel="noreferrer"><img src={cloudProject} className="zoom" alt="Cloud infrastructure diagram with distributed services" width="100%"/></a>
                <a href="https://github.com/gustavopelayo/cloud-infrastructure" target="_blank" rel="noreferrer"><h2>Cloud Infrastructure Manager</h2></a>
                <p>Architected cloud deployment pipeline using AWS, Terraform, and Jenkins. Enables automated infrastructure provisioning and monitoring with 99.9% uptime reliability.</p>
            </div>
            <div className="project">
                <a href="https://github.com/gustavopelayo/ai-recommendation-engine" target="_blank" rel="noreferrer"><img src={aiMlProject} className="zoom" alt="AI recommendation system with machine learning models" width="100%"/></a>
                <a href="https://github.com/gustavopelayo/ai-recommendation-engine" target="_blank" rel="noreferrer"><h2>AI Recommendation Engine</h2></a>
                <p>Built intelligent recommendation system using collaborative filtering and deep learning. Implemented with TensorFlow and Python, achieving 92% user satisfaction rate.</p>
            </div>
        </div>
    </div>
    );
}

export default Project;