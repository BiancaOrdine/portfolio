import React from 'react';
import './App.css';

const images = {
  star: "src/assets/star-badge.png", 
  ticketBackground: "src/assets/big-ticket.png", 
  project1Img: "src/assets/project-1.png",
  project2Img: "src/assets/project-2.png",
  separator: "src/assets/ticket-tape.png", //
};


const skillsData = [
  { img: "src/assets/html.png", link: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { img: "src/assets/css.png", link: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { img: "src/assets/js.png", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { img: "src/assets/python 1.png", link: "https://aws.amazon.com/pt/what-is/python//" },
  { img: "src/assets/postman.png", link: "https://notagateway.com.br/blog/postman/" },
  { img: "src/assets/react.png", link: "https://www.alura.com.br/artigos/react-js?srsltid=AfmBOoqW7y5cRuW3jKWD3_8Y4v7BOFCcF-QFq121Scnmdb5x1HQ-Wmax" },
  { img: "src/assets/php.png", link: "https://www.hostinger.com/br/tutoriais/o-que-e-php-guia-basico" },
  { img: "src/assets/angular.png", link: "hhttps://www.alura.com.br/artigos/angular-js?srsltid=AfmBOoqJQzyLROD1inXtR8BcdI6BJfKvNn-pFRAIAX65C84wKym_N_U8" },
  { img: "src/assets/ionic.png", link: "https://www.treinaweb.com.br/blog/o-que-e-ionic" },
  { img: "src/assets/git.png", link: "https://www.atlassian.com/br/git/tutorials/what-is-git" },
  { img: "src/assets/github.png", link: "https://www.hostinger.com/br/tutoriais/o-que-github" },
  { img: "src/assets/supabase.png", link: "https://desenvolvo.com/supabase-uma-plataforma-de-desenvolvimento-de-aplicativos-web/" },
  { img: "src/assets/canva.png", link: "https://www.hostgator.com.br/blog/o-que-e-canva/" },
  { img: "src/assets/figma.png", link: "https://www.alura.com.br/artigos/figma?srsltid=AfmBOoo-9bI381yt2l-17NC-jScth6EH9n1ckPeCsqZU6OIFBtWhK7Gc" },
  { img: "src/assets/notion.png", link: "https://www.thegoodtrade.com/features/what-is-notion/" },
  { img: "src/assets/jira.png", link: "https://www.atlassian.com/br/software/jira/features" },
  { img: "src/assets/trello.png", link: "https://trello.com/pt-BR/tour/" },
  { img: "src/assets/word.png", link: "lenovo.com/br/pt/glossary/microsoft-word/?srsltid=AfmBOopmBuqCMcyJtS0WActXO3_l3ML8RH0jdGX7oJv9ApE1QZrHapjh" },
  { img: "src/assets/excel.png", link: "https://ebaconline.com.br/blog/o-que-e-para-que-serve-excel" },
  { img: "src/assets/power bi.png", link: "https://ebaconline.com.br/blog/o-que-e-power-bi" },
];


function App() {
  return (
    <div className="portfolio-container">
      
      <div className="marquee-container">
        <div className="marquee-content">
          <span>SOFTWARE DEVELOPER ★ AGILE METHODOLOGY ★ SOFTWARE ENGINEER ★ SOFTWARE SOLUTIONS ARCHITECT ★ </span>
          <span>SOFTWARE DEVELOPER ★ AGILE METHODOLOGY ★ SOFTWARE ENGINEER ★ SOFTWARE SOLUTIONS ARCHITECT ★ </span>
          <span>SOFTWARE DEVELOPER ★ AGILE METHODOLOGY ★ SOFTWARE ENGINEER ★ SOFTWARE SOLUTIONS ARCHITECT ★ </span>
        </div>
      </div>

      <header className="hero-section">
        <div className="content-wrapper hero-wrapper">
        
            <div className="floating-star">
                <img src={images.star} alt="Based in Mogi das Cruzes" />
            </div>

            <nav className="hero-nav">
                <div className="nav-pill">
                    <a href="#about">About Me</a>
                    <a href="#portfolio">My portfolio</a>
                    <a href="#contacts">My contacts</a>
                </div>
                <div className="hero-socials">
                    <img src="src/assets/insta.png" alt="" className="icon-social" />
                    <img src="src/assets/linke.png" alt="" className="icon-social" />
                </div>
            </nav>

            <div className="hero-main">
                <div className="hero-text-block">
                    <h1>YOUR FRONT-ROW<br />PASS TO MY WORK</h1>
                    <p>Explore my projects, discover my authentic tech style, and see how I turn ideas into software that performs center stage.</p>
                    <a href="#portfolio"><button className="btn-primary">See my projects</button></a>
                </div>
            </div>
        </div>
        
        <div className="hero-footer-name">
          BIANCA ORDINE
        </div>
      </header>

      <section id="about" className="about-section">
        <div className="content-wrapper">
            <h2 className="section-title extra-large">OFF THE SCRIPT: WHO IS BIANCA ORDINE?</h2>
            
            <div className="ticket-container">
            <img src={images.ticketBackground} alt="Behind the Scenes Ticket" className="ticket-img-large" />
            </div>

            <div className="about-text">
            <p>
                Olá! Eu sou <strong>Bianca Ordine</strong> — estudante de <strong>Engenharia de Software</strong> apaixonada por criar experiências digitais com propósito. Acredito que a tecnologia é uma <strong>ponte entre ideias e impacto real</strong>. Gosto de aprender, desenvolver soluções e explorar como design, desenvolvimento e inovação se conectam para melhorar a vida das pessoas.
            </p>
            <p>Este portfólio é um retrato da minha jornada — e <strong>está apenas começando.</strong></p>
            </div>
        </div>
        
      </section>

      

      <section className="tech-stack-section">
        <div className="content-wrapper">
            <h2 className="section-title extra-large">TECH STACK & SKILLS</h2>
            <div className="skills-grid">
            {skillsData.map((skill, i) => (
                <a key={i} href={skill.link} target="_blank" rel="noopener noreferrer" className="skill-item">
                    <img src={skill.img} alt="Skill Icon" />
                </a>
            ))}
            </div>
        </div>
      </section>

      <section id="portfolio" className="projects-section">
        <div className="content-wrapper align-left">
          <span className="subtitle">&lt;--! Your Ticket to Creative Impact --&gt;</span>
          <h2 className="big-title">LIGHTS ON. <br/>LET THE SHOW BEGIN.</h2>
        </div>

        <div className="content-wrapper">
            <div className="tickets-row">
            {/* PROJETO 1 */}
            <a href="https://biancaordine.github.io/Assistente-de-Estudo/" target="_blank" rel="noopener noreferrer" className="project-link">
                <img src={images.project1Img} alt="Assistente de IA" className="project-full-img" />
            </a>

            {/* PROJETO 2  */}
            <a href="https://biancaordine.github.io/STEM/" target="_blank" rel="noopener noreferrer" className="project-link">
                <img src={images.project2Img} alt="Elas Movem o Futuro" className="project-full-img" />
            </a>
            </div>
        </div>
      </section>

    
      <footer id="contacts" className="footer-section">
        <div className="content-wrapper">
            <div className="contact-card">
                <div className="contact-header-icons">
                    <img src="src/assets/insta.png" alt="" />
                    <img src="src/assets/linke.png" alt="" />
                </div>
                <div className="contact-text-content">
                    <h2>LET’S LEVEL UP YOUR<br />VISION: CONNECT WITH ME!</h2>
                    <p>Me chama e a gente cria algo único do jeitinho que você imaginou.</p>
                    <button className="btn-black">Contate-me</button>
                </div>
            </div>
        </div>

        <div className="footer-bottom">
          <div className="content-wrapper footer-flex">
            <div className="footer-info">
              <h3>BIANCA ORDINE</h3>
              <p>Desenvolvedora web criando experiências front-end intuitivas e impactantes que dão vida às ideias.</p>
            </div>
            <div className="footer-social">
              <h3>SOCIAL</h3>
              <div className="icons">
                <img src="src/assets/insta.png" alt="" />
                <img src="src/assets/linke.png" alt="" />
              </div>
            </div>
          </div>
          <div className="copyright">
            <hr />
            <p>© Copyright 2025 . Made by <strong>Bianca Ordine</strong></p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;