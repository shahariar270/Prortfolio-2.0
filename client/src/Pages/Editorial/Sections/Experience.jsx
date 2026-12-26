import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchContent } from '../../../store/slices/contentSlice'
import { principles, processSteps } from '../content'

const pad = (n) => String(n).padStart(2, '0')

export const Experience = () => {
    const dispatch = useDispatch()
    const experience = useSelector((state) => state.content.about?.experience) || []

    useEffect(() => {
        dispatch(fetchContent())
    }, [dispatch])

    return (
        <section id="sec-experience" className="st-editorial__section st-editorial__experience">
            <p className="st-editorial__eyebrow">Experience</p>
            <h2 className="st-editorial__heading">Professional Experience</h2>

            <div className="st-editorial__about-list">
                {experience.map((exp) => (
                    <article className="st-editorial__about-row" key={`${exp.title}-${exp.company}`}>
                        <span className="st-editorial__about-period">{exp.period}</span>
                        <div>
                            <h3>
                                {exp.title} <span>— {exp.company}</span>
                            </h3>
                            {exp.summary && <p className="st-editorial__experience-summary">{exp.summary}</p>}
                            {exp.points?.length > 0 && (
                                <>
                                    <h4 className="st-editorial__experience-label">Key contributions</h4>
                                    <ul>
                                        {exp.points.map((point) => (
                                            <li key={point}>{point}</li>
                                        ))}
                                    </ul>
                                </>
                            )}
                            {exp.technologies?.length > 0 && (
                                <div className="st-editorial__project-tech st-editorial__experience-tech">
                                    {exp.technologies.map((tech) => (
                                        <span key={tech}>{tech}</span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </article>
                ))}
            </div>

            <div className="st-editorial__subsection">
                <p className="st-editorial__eyebrow">How I Work</p>
                <h3 className="st-editorial__subheading">A Practical Approach to Software Development.</h3>
                <ol className="st-editorial__process">
                    {processSteps.map((step, index) => (
                        <li key={step.title}>
                            <span className="st-editorial__service-num">{pad(index + 1)}</span>
                            <h4>{step.title}</h4>
                            <p>{step.description}</p>
                        </li>
                    ))}
                </ol>
            </div>

            <div className="st-editorial__subsection">
                <p className="st-editorial__eyebrow">Engineering Principles</p>
                <h3 className="st-editorial__subheading">What I Value in Software Engineering</h3>
                <div className="st-editorial__principles">
                    {principles.map((item) => (
                        <article key={item.title}>
                            <h4>{item.title}</h4>
                            <p>{item.description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
