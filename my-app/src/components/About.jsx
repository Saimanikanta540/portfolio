import { createElement } from 'react'
import { FiCpu, FiLayers, FiDatabase } from 'react-icons/fi'
export default function About() {
  return (
    <section id="about">
      <div className="wrap split">
        <div>
          <h2>About Me</h2>
          <p>
            I’m interested in how AI models work and how to build software
            around them. At KL University, I’m studying computational
            intelligence alongside algorithms and databases.
          </p>
          <p>
            My projects range from implementing a tokenizer in Python to
            designing Java services that handle vehicle bookings.
          </p>
        </div>
        <div className="focus">
          {[
            [FiCpu, 'AI Engineering', 'Language models and optimization'],
            [
              FiDatabase,
              'Backend Development',
              'Spring Boot, APIs and microservices',
            ],
            [
              FiLayers,
              'Full Stack Development',
              'React interfaces and data-driven applications',
            ],
          ].map(([Icon, title, text]) => (
            <div key={title}>
              {createElement(Icon)}
              <div>
                <h3>{title}</h3>
                {text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
