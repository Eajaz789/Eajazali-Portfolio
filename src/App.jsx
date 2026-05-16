import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [loading, setLoading] = useState(true);
  const [navActive, setNavActive] = useState(false);
  const [typingText, setTypingText] = useState('');
  
  const [projects] = useState([
    {
      _id: 1,
      title: 'Indian Terrain Website',
      description: 'An E-Commerce website clone built with HTML, CSS, Bootstrap, media queries, and JavaScript.',
      image: '/images/Screenshot 2026-03-02 101748.png',
      githubLink: 'https://github.com/Eajaz789/JavaScript-Project.git',
      liveLink: 'https://indian-terrain-530.netlify.app/',
      technologies: ['HTML', 'CSS', 'Bootstrap', 'JavaScript']
    },
    {
      _id: 2,
      title: 'GYM Website',
      description: 'A gym website built with HTML, CSS, Bootstrap, and media queries.',
      image: '/images/Screenshot 2026-03-02 104014.png',
      githubLink: 'https://github.com/Eajaz789/BootStrap-project.git',
      liveLink: 'https://moonlit-praline-62e0cb.netlify.app/',
      technologies: ['HTML', 'CSS', 'Bootstrap', 'Media Queries']
    },
    {
      _id: 3,
      title: 'Nike Clone',
      description: 'A Nike website clone built with HTML, CSS, and media queries.',
      image: '/images/images.png',
      githubLink: 'https://github.com/Eajaz789/Media-Qurey.git',
      liveLink: 'https://comforting-fairy-24a879.netlify.app/',
      technologies: ['HTML', 'CSS', 'Media Queries']
    }
  ]);
  
  // Typing animation
  useEffect(() => {
    const phrases = ['Backend Developer', 'Node.js Developer', 'Creative Web Developer'];
    let currentPhraseIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let timeoutId;

    function typeWriter() {
      const currentPhrase = phrases[currentPhraseIndex];
      
      if (isDeleting) {
        setTypingText(currentPhrase.substring(0, currentCharIndex - 1));
        currentCharIndex--;
      } else {
        setTypingText(currentPhrase.substring(0, currentCharIndex + 1));
        currentCharIndex++;
      }
      
      if (!isDeleting && currentCharIndex === currentPhrase.length) {
        timeoutId = setTimeout(() => { isDeleting = true; typeWriter(); }, 2000);
        return;
      } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
      }
      
      const typingSpeed = isDeleting ? 50 : 100;
      timeoutId = setTimeout(typeWriter, typingSpeed);
    }

    typeWriter();

    return () => clearTimeout(timeoutId);
  }, []);

  // Window load for initial loading screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll Progress and Observer
  useEffect(() => {
    const scrollProgress = document.createElement('div');
    scrollProgress.className = 'scroll-progress';
    document.body.appendChild(scrollProgress);

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = (totalScroll / windowHeight) * 100;
      scrollProgress.style.width = scroll + '%';
    };

    window.addEventListener('scroll', handleScroll);

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in', 'visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('section:not(#hero)').forEach(section => {
      observer.observe(section);
    });

    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          fill.style.width = fill.dataset.skill + '%';
        }
      });
    }, observerOptions);
    document.querySelectorAll('.skill-fill').forEach(fill => skillObserver.observe(fill));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (document.body.contains(scrollProgress)) {
        document.body.removeChild(scrollProgress);
      }
      observer.disconnect();
      skillObserver.disconnect();
    };
  }, []);



  // Particles JS
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();

    let particles = [];
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 3 + 1;
        this.color = Math.random() > 0.5 ? 'rgba(0,245,255,0.5)' : 'rgba(139,92,246,0.5)';
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }
    
    for (let i = 0; i < 100; i++) {
        particles.push(new Particle());
    }

    let animationFrameId;
    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animateParticles);
    }
    animateParticles();

    window.addEventListener('resize', resizeCanvas);
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message')
    };

    // Simulated contact form submission (No Backend)
    console.log('Sending message:', data);
    setTimeout(() => {
      alert('Message sent successfully! (Simulated)');
      e.target.reset();
    }, 500);
  };


  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    setNavActive(false);
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div id="loading" className={!loading ? 'hide' : ''} style={{ display: !loading ? 'none' : 'flex' }}>
        <div className="spinner"></div>
      </div>
      
      <nav className="navbar">
        <div className="container">
          <div className="logo">Eajaz Ali</div>
          <ul className={`nav-links ${navActive ? 'active' : ''}`}>
            <li><a href="#hero" onClick={(e) => handleSmoothScroll(e, '#hero')}>Home</a></li>
            <li><a href="#about" onClick={(e) => handleSmoothScroll(e, '#about')}>About</a></li>
            <li><a href="#skills" onClick={(e) => handleSmoothScroll(e, '#skills')}>Skills</a></li>
            <li><a href="#projects" onClick={(e) => handleSmoothScroll(e, '#projects')}>Projects</a></li>
            <li><a href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')}>Contact</a></li>
          </ul>
          <div className={`hamburger ${navActive ? 'active' : ''}`} onClick={() => setNavActive(!navActive)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <section id="hero" className="hero">
        <canvas id="particles-js" ref={canvasRef}></canvas>
        <div className="hero-content">
          <div className="profile-container">
            <div className="profile-image">
              <span>EA</span>
            </div>
          </div>
          <div className="hero-text">
            <h1>Hi, I'm <span className="highlight">Eajaz Ali</span></h1>
            <div className="typing-container">
              <h2 id="typing-text">{typingText}</h2>
            </div>
            <p>Passionate Backend developer creating innovative web solutions</p>
            <div className="hero-buttons">
              <a href="#projects" className="btn primary" onClick={(e) => handleSmoothScroll(e, '#projects')}>View Projects</a>
              <a href="#contact" className="btn secondary" onClick={(e) => handleSmoothScroll(e, '#contact')}>Contact Me</a>
              <a href="/resume.pdf" className="btn tertiary" download>Download Resume</a>
            </div>
          </div>
        </div>
        <div className="floating-shapes">
          <div className="shape shape1"></div>
          <div className="shape shape2"></div>
          <div className="shape shape3"></div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-image">
              <div className="profile-placeholder">
                <span>Eajaz Ali</span>
              </div>
            </div>
            <div className="about-text">
              <p>Hello! I'm Eajaz Ali, a dedicated full-stack developer with a passion for creating exceptional digital experiences. With expertise in modern web technologies, I specialize in building responsive, user-friendly applications that solve real-world problems.</p>
              <div className="about-details">
                <div className="detail">
                  <h3>Education</h3>
                  <p>Bachelor of Science in Information Technology</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>Frontend</h3>
              <div className="skill-items">
                <div className="skill-item">
                  <span>HTML</span>
                  <div className="skill-bar">
                    <div className="skill-fill" data-skill="95"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <span>CSS</span>
                  <div className="skill-bar">
                    <div className="skill-fill" data-skill="90"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <span>JavaScript</span>
                  <div className="skill-bar">
                    <div className="skill-fill" data-skill="85"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="skill-card">
              <h3>Backend</h3>
              <div className="skill-items">
                <div className="skill-item">
                  <span>Node.js</span>
                  <div className="skill-bar">
                    <div className="skill-fill" data-skill="90"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <span>Express.js</span>
                  <div className="skill-bar">
                    <div className="skill-fill" data-skill="85"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="skill-card">
              <h3>Database</h3>
              <div className="skill-items">
                <div className="skill-item">
                  <span>MongoDB</span>
                  <div className="skill-bar">
                    <div className="skill-fill" data-skill="80"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="skill-card">
              <h3>Tools</h3>
              <div className="skill-items">
                <div className="skill-item">
                  <span>Git</span>
                  <div className="skill-bar">
                    <div className="skill-fill" data-skill="90"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <span>GitHub</span>
                  <div className="skill-bar">
                    <div className="skill-fill" data-skill="85"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="skill-card">
              <h3>Programming Languages</h3>
              <div className="skill-items">
                <div className="skill-item">
                  <span>C</span>
                  <div className="skill-bar">
                    <div className="skill-fill" data-skill="85"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <span>C++</span>
                  <div className="skill-bar">
                    <div className="skill-fill" data-skill="80"></div>
                  </div>
                </div>
                <div className="skill-item">
                  <span>DSA</span>
                  <div className="skill-bar">
                    <div className="skill-fill" data-skill="75"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid" id="projects-grid">
            {projects.length === 0 ? (
              <p>No projects available yet.</p>
            ) : (
              projects.map((project, index) => (
                <div key={project._id || index} className={`project-card ${index === 0 ? 'small-image' : ''}`}>
                  <div className="project-image">
                    {project.image ? <img src={project.image} alt={project.title} /> : <div className="project-placeholder">Project</div>}
                  </div>
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tech">
                      {project.technologies.map((tech, i) => <span key={i}>{tech}</span>)}
                    </div>
                    <div className="project-links">
                      <a href={project.liveLink} target="_blank" rel="noreferrer">Live Demo</a>
                      <a href={project.githubLink} target="_blank" rel="noreferrer">GitHub</a>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Contact Me</h2>
          <div className="contact-content">
            <form className="contact-form" id="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-group">
                <input type="text" id="name" name="name" required />
                <label htmlFor="name">Name</label>
              </div>
              <div className="form-group">
                <input type="email" id="email" name="email" required />
                <label htmlFor="email">Email</label>
              </div>
              <div className="form-group">
                <textarea id="message" name="message" required></textarea>
                <label htmlFor="message">Message</label>
              </div>
              <button type="submit" className="btn primary">Send Message</button>
            </form>
            <div className="contact-info">
              <h3>Get In Touch</h3>
              <p>Ready to work together? Let's build something amazing!</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <h3>Eajaz Ali</h3>
              <p>Backend Developer</p>
            </div>
            <div className="social-links">
              <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Eajaz Ali. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
