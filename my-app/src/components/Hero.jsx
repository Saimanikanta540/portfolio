import { FiArrowUpRight, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'
import { FaJava, FaReact } from 'react-icons/fa'
import { SiPytorch } from 'react-icons/si'
import { DiPython } from 'react-icons/di'
import { github, linkedin, email } from '../profile'
export default function Hero() {
  return (
    <section id="home" className="wrap hero">
      <div>
        <div className="intro">
          <i /> Hello, I’m
        </div>
        <h1>
          Pasumarthi
          <br />
          Sai Manikanta<span>.</span>
        </h1>
        <div className="role">
          AI Engineering <b>|</b> Full Stack Development
        </div>
        <p>
          Computer Science Engineering student at KL University, specializing in
          AI for Computational Intelligence. With a strong foundation in Java,
          Python, Spring Boot and full-stack development, I am focused on
          building intelligent applications, exploring Large Language Models and
          developing practical AI-driven solutions.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">
            View Projects <FiArrowUpRight />
          </a>
          <a className="button" href="#contact">
            <FiMail />
            Get in Touch
          </a>
        </div>
        <div className="social">
          <a href={github} aria-label="GitHub">
            <FiGithub />
          </a>
          <a href={linkedin} aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          <a href={'mailto:' + email} aria-label="Email">
            <FiMail />
          </a>
        </div>
      </div>
      <div className="art" aria-hidden="true">
        <div className="portrait">
          <img
            width="500"
            height="500"
            fetchPriority="high"
            src="/favicon.webp"
            alt=""
          />
        </div>
        <div className="tile python">
          <DiPython />
        </div>
        <div className="tile react">
          <FaReact />
        </div>
        <div className="tile java">
          <FaJava />
        </div>
        <div className="tile torch">
          <SiPytorch />
        </div>
      </div>
    </section>
  )
}
