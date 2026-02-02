import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker, faPython } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "Python",
    "PHP",
    "Java",
    "JavaScript",
    "Django",
    "Flask",
    "FastAPI",
    "Symfony",
    "NodeJs",
    "HTML",
    "CSS"
];

const labelsSecond = [
    "MySQL",
    "PostgreSQL",
    "NoSQL",
    "Docker",
    "AWS",
    "RabbitMQ",
    "VueJs",
    "GitLab CI/CD",
    "Unix"
];

const labelsThird = [
    "Pandas",
    "NumPy",
    "Plotly",
    "TensorFlow",
    "Scikit-learn",
    "Agile",
    "CI/CD",
    "Systems Design",
    "Testing"
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>Backend Development & APIs</h3>
                    <p>Experienced in building scalable backend systems and RESTful APIs using Python, PHP, and JavaScript. Strong expertise in frameworks like Django, Flask, FastAPI, and Symfony for enterprise-grade applications.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDocker} size="3x"/>
                    <h3>Database & DevOps</h3>
                    <p>Proficient in designing complex data workflows and database systems with MySQL, PostgreSQL, and NoSQL. Experience with containerization using Docker, cloud infrastructure (AWS), and CI/CD automation.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    <h3>Data Engineering & Research</h3>
                    <p>Research background in network optimization and multimedia streaming systems. Experience with data analysis using Pandas, NumPy, machine learning with TensorFlow and Scikit-learn, and performance analysis of distributed systems.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;