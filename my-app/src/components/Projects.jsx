import { useState } from 'react'
import { FiGithub, FiArrowUpRight } from 'react-icons/fi'
import { github } from '../profile'
import { projects, categories } from '../projects'
function Card({ item }) {
  return (
    <article>
      <div className="project-title">
        <h3>{item.title}</h3>
        {item.progress && <strong>In progress</strong>}
      </div>
      <div>
        <p>{item.description}</p>
        <div className="tags">
          {item.tech.split(', ').map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
      <div className="links">
        <a
          href={github + '/' + item.repo}
          aria-label={item.title + ' on GitHub'}
        >
          <FiGithub />
          GitHub
        </a>
        {item.demo && (
          <a href={item.demo}>
            Live demo <FiArrowUpRight />
          </a>
        )}
      </div>
    </article>
  )
}
export default function Projects() {
  const [filter, setFilter] = useState('All')
  return (
    <section id="projects">
      <div className="wrap">
        <h2>Featured Projects</h2>
        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={c === filter}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {[projects.slice(0, 6), projects.slice(6)].map((group, i) => {
            const list = group.filter(
              (p) => filter === 'All' || p.categories.includes(filter),
            )
            return (
              list.length > 0 && (
                <div key={i}>
                  {i === 1 && <h3 className="more">More Projects</h3>}
                  <div className="project-list">
                    {list.map((item) => (
                      <Card key={item.repo} item={item} />
                    ))}
                  </div>
                </div>
              )
            )
          })}
        </div>
      </div>
    </section>
  )
}
