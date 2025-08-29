import React, { useState } from 'react';
import './Home.css';

const Home = () => {
  const [openCard, setOpenCard] = useState(null);

  const toggleCard = (cardName) => {
    setOpenCard(openCard === cardName ? null : cardName);
  };

  return (
    <div className="home-container">
      <div className="cv-content">
        <div className="profile-header">
          <img 
            src="/2022.jpg" 
            alt="Profile" 
            className="profile-pic"
          />
          <h1>Lesoetsa Emmanuel Jonkomane</h1>
          <p className="title">Full Stack Developer</p>
          <p><strong>Click on Bio, Educational Background and Skills to check them</strong></p>
        </div>

        {/* Bio Card */}
        <div 
          className={`card ${openCard === "bio" ? "open" : ""}`} 
          onClick={() => toggleCard("bio")}
        >
          <h2>Bio</h2>
          {openCard === "bio" && (
            <p>
              Passionate full-stack developer with 5 years of experience in building 
              web applications. Specialized in React, Node.js, and modern JavaScript 
              frameworks. Always eager to learn new technologies and solve complex problems.
            </p>
          )}
        </div>

        {/* Education Card */}
        <div 
          className={`card ${openCard === "education" ? "open" : ""}`} 
          onClick={() => toggleCard("education")}
        >
          <h2>Educational Background</h2>
          {openCard === "education" && (
            <>
              <div className="education-item">
                <h3>Master of Computer Science</h3>
                <p>University of Cape Town, 2018-2020</p>
              </div>
              <div className="education-item">
                <h3>Bachelor of Software Engineering</h3>
                <p>Limkokwing University of Creative Technology, 2014-2018</p>
              </div>
            </>
          )}
        </div>

        {/* Skills Card */}
        <div 
          className={`card ${openCard === "skills" ? "open" : ""}`} 
          onClick={() => toggleCard("skills")}
        >
          <h2>Skills</h2>
          {openCard === "skills" && (
            <ul className="skills-list">
              <li>React.js</li>
              <li>JavaScript</li>
              <li>HTML5 & CSS</li>
              <li>MySQL</li>
              <li>Git & GitHub</li>
              <li>Python</li>
              <li>Java</li>
              <li>C++</li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
