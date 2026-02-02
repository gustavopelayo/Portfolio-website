import React from "react";
import '../assets/styles/AboutMe.scss';

function AboutMe() {
  return (
    <div className="about-me-container" id="about">
      <div className="about-content">
        <h1>About Me & Other Projects</h1>
        
        <div className="interests-grid">
          <div className="interest-card">
            <h3>📚 Literature & Learning</h3>
            <p>
              Passionate reader with a deep appreciation for classic literature, contemporary fiction, and technical books. 
              I particularly enjoy works that challenge analytical thinking and explore complex problem-solving approaches.
            </p>
            <p>
              My reading spans from philosophical works to modern software engineering practices, always seeking insights 
              that enhance critical thinking and creativity.
            </p>
            <div className="professional-connection">
              How it enhances my work: Reading develops analytical thinking, improves communication skills, and provides 
              diverse perspectives that inform my approach to complex technical challenges.
            </div>
          </div>
          
          <div className="interest-card">
            <h3>🎮 Strategic Gaming</h3>
            <p>
              Enthusiast of strategic and puzzle-solving games that require logical thinking and systematic approaches. 
              I enjoy games that present complex systems to analyze and optimize.
            </p>
            <p>
              From tactical strategy games to intricate puzzle platforms, I appreciate the design patterns and 
              algorithmic thinking required to master these digital challenges.
            </p>
            <div className="professional-connection">
              How it enhances my work: Gaming develops pattern recognition, systematic problem-solving approaches, 
              and the ability to think several steps ahead—essential skills in software architecture and debugging.
            </div>
          </div>
          
          <div className="interest-card">
            <h3>🚴‍♂️ Cycling & Fitness</h3>
            <p>
              Dedicated cyclist who values the physical and mental benefits of regular riding. Cycling provides 
              both fitness maintenance and a sustainable approach to transportation.
            </p>
            <p>
              I appreciate the engineering behind bicycle mechanics, route optimization, and the intersection 
              of technology with sustainable transportation solutions.
            </p>
            <div className="professional-connection">
              How it enhances my work: Cycling builds discipline, stress management, and endurance—qualities that 
              directly translate to maintaining focus during complex technical projects and long development cycles.
            </div>
          </div>
        </div>
        
        <div className="advocacy-section">
          <h2>🌱 Cycling Advocacy & Community Impact</h2>
          <div className="advocacy-content">
            <div className="advocacy-item">
              <h4>Sustainable Transportation Initiatives</h4>
              <p>
                Active participant in promoting cycling as a viable alternative to car-dependent transportation. 
                I support infrastructure improvements and policy changes that make cycling safer and more accessible.
              </p>
              <span className="date-range">2020 - Present</span>
              <div className="impact">
                Impact: Contributing to environmental consciousness and healthier urban planning discussions 
                in local communities.
              </div>
            </div>
            
            <div className="advocacy-item">
              <h4>Community Cycling Promotion</h4>
              <p>
                Engage with local cycling groups and newcomers to promote the benefits of cycling for health, 
                environment, and community building. I share knowledge about safe cycling practices and route planning.
              </p>
              <span className="date-range">2019 - Present</span>
              <div className="impact">
                Impact: Helping individuals discover cycling as both recreation and practical transportation, 
                fostering a more connected and environmentally conscious community.
              </div>
            </div>
            
            <div className="advocacy-item">
              <h4>Urban Cycling Accessibility</h4>
              <p>
                Advocate for improved cycling infrastructure, including safe bike lanes, secure parking, 
                and integration with public transportation systems to make cycling accessible to all community members.
              </p>
              <span className="date-range">2021 - Present</span>
              <div className="impact">
                Impact: Supporting policy discussions that prioritize pedestrian and cyclist safety, 
                contributing to more inclusive urban transportation planning.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;