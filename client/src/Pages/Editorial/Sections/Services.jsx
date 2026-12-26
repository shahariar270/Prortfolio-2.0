import React from 'react'
import { processSteps, services } from '../content'

export const Services = () => (
    <section id="sec-services" className="st-editorial__section st-editorial__services">
        <p className="st-editorial__eyebrow">Services</p>
        <h2 className="st-editorial__heading">Software Solutions for Real Business Challenges.</h2>
        <p className="st-editorial__intro">
            I help businesses build, improve, and integrate software solutions based on their operational and
            technical requirements.
        </p>

        <div className="st-editorial__service-grid">
            {services.map((service) => (
                <article className="st-editorial__service-card" key={service.title}>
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
            <p className="st-editorial__eyebrow">How I Work</p>
            <h3 className="st-editorial__subheading">A Practical Approach to Software Development.</h3>
            <ol className="st-editorial__process">
                {processSteps.map((step) => (
                    <li key={step.title}>
                        <h4>{step.title}</h4>
                        <p>{step.description}</p>
                    </li>
                ))}
            </ol>
        </div>
    </section>
)
