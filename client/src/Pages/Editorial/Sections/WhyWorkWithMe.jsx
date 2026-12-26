import React from 'react'
import { whyWorkWithMe } from '../content'

export const WhyWorkWithMe = () => (
    <section className="st-editorial__section st-editorial__why">
        <p className="st-editorial__eyebrow">Why Work With Me</p>
        <h2 className="st-editorial__heading">Thoughtful Engineering. Practical Solutions.</h2>
        <p className="st-editorial__intro">
            I approach development with a focus on understanding problems before choosing technologies.
        </p>
        <ul className="st-editorial__why-list">
            {whyWorkWithMe.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
        <p className="st-editorial__why-closing">
            My goal is not simply to deliver code, but to build software that serves a real purpose.
        </p>
    </section>
)
