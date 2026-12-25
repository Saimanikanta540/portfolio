import { skills, profiles } from '../profile'
import { FiArrowUpRight } from 'react-icons/fi'
export default function Education() {
  return (
    <>
      <section id="skills">
        <div className="wrap">
          <h2>Technical Skills</h2>
          <div className="skills">
            {Object.entries(skills).map(([key, value]) => (
              <div key={key}>
                <h3>{key}</h3>
                {value}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="education">
        <div className="wrap">
          <h2>Education</h2>
          {[
            [
              '2023–2027',
              'B.Tech in Computer Science Engineering',
              'KL University (KLEF Deemed to be University)',
              'CGPA 9.49/10',
              'AI for Computational Intelligence',
            ],
            [
              '2021–2023',
              'Intermediate (Class XII) - MPC',
              'Amaravathi Junior College',
              'Marks 931/1000',
            ],
            ['2019–2021', 'Class X', 'DR.KKR Gowtham School', 'CGPA 10/10'],
          ].map(([years, degree, school, score, focus]) => (
            <div className="study" key={years}>
              <strong>{years}</strong>
              <div>
                <h3>{degree}</h3>
                {school}
                {focus && <div>{focus}</div>}
              </div>
              <strong className="score">{score}</strong>
            </div>
          ))}
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2>Coding Profiles</h2>
          <div className="actions">
            {Object.entries(profiles).map(([label, url]) => (
              <a className="button" key={label} href={url}>
                {label}
                <FiArrowUpRight />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
