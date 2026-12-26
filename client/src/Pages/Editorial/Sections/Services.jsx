import React from 'react'
import { businessProblems, services } from '../content'

const pad = (n) => String(n).padStart(2, '0')

export const Services = () => (
    <section id="sec-services" className="st-editorial__section st-editorial__services">
        <p className="st-editorial__eyebrow">Services</p>
        <h2 className="st-editorial__heading">Software Solutions for Real Business Challenges.</h2>
        <p className="st-editorial__intro">
            I help businesses build, improve, and integrate software solutions based on their operational and
            technical requirements.
        </p>

        <div className="st-editorial__service-grid">
            {services.map((service, index) => (
                <article className="st-editorial__service-card" key={service.title}>
                    <span className="st-editorial__service-num">{pad(index + 1)}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul>
                        {service.deliverables.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </article>
            ))}
        </div>

        <div className="st-editorial__subsection">
            <p className="st-editorial__eyebrow">Business Problems I Solve</p>
            <h3 className="st-editorial__subheading">Turning Technical Challenges Into Practical Solutions.</h3>
            <div className="st-editorial__problem-list">
                {businessProblems.map((item) => (
                    <article className="st-editorial__problem" key={item.title}>
                        <h4>{item.title}</h4>
                        <p>{item.problem}</p>
                        <p className="st-editorial__problem-approach">
                            <strong>My approach:</strong> {item.approach}
                        </p>
                    </article>
                ))}
            </div>
        </div>
    </section>
)
