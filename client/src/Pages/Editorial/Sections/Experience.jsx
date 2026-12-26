import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchContent } from '../../../store/slices/contentSlice'

// "GemCRM — Building React interfaces…" renders the part before the dash in
// bold so each contribution is skimmable; plain points render as-is
const renderPoint = (point) => {
    const [lead, ...rest] = point.split(' — ')
    if (!rest.length) return point
    return (
        <>
            <strong>{lead}</strong> — {rest.join(' — ')}
        </>
    )
}

export const Experience = () => {
    const dispatch = useDispatch()
    const experience = useSelector((state) => state.content.about?.experience) || []

    useEffect(() => {
        dispatch(fetchContent())
    }, [dispatch])

    return (
        <section id="sec-experience" className="st-editorial__section st-editorial__experience">
            <p className="st-editorial__eyebrow">Career</p>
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
                                            <li key={point}>{renderPoint(point)}</li>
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
        </section>
    )
}
