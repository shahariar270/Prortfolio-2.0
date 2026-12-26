import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchContent } from '../../../store/slices/contentSlice'
import Skeleton from '@Component/Skeleton'
import defaultProfileImg from '../../../assets/images/profile.jpg'
import { aboutDrives, closingLine } from '../content'
import { Skills } from './Skills'

export const About = () => {
    const dispatch = useDispatch()
    const about = useSelector((state) => state.content.about)
    const loaded = useSelector((state) => state.content.aboutLoaded || state.content.loaded)
    const status = useSelector((state) => state.content.aboutStatus)

    useEffect(() => {
        dispatch(fetchContent())
    }, [dispatch])

    const education = about?.education || []

    if (!loaded && status !== 'failed') {
        return (
            <section id="sec-about" className="st-editorial__section st-editorial__about">
                <p className="st-editorial__eyebrow">About</p>
                <h2 className="st-editorial__heading">Engineering Software With Purpose.</h2>
                <div className="st-editorial__about-grid">
                    <Skeleton className="st-editorial__about-photo" width="100%" height="320px" />
                    <div className="st-editorial__about-body st-editorial__skeleton-group">
                        <Skeleton width="95%" height="1.2em" />
                        <Skeleton width="85%" height="1.2em" />
                        <Skeleton width="60%" height="1.2em" />
                        <Skeleton width="100%" height="90px" />
                        <Skeleton width="100%" height="90px" />
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section id="sec-about" className="st-editorial__section st-editorial__about">
            <p className="st-editorial__eyebrow">About</p>
            <h2 className="st-editorial__heading">Engineering Software With Purpose.</h2>
            {status === 'failed' && !about && (
                <p className="st-editorial__about-status">Couldn't load — please refresh.</p>
            )}
            <div className="st-editorial__about-grid">
                <img className="st-editorial__about-photo" src={about?.photo || defaultProfileImg} alt="Shahariar" />
                <div className="st-editorial__about-body">
                    {about?.bio && <p className="st-editorial__about-lede">{about.bio}</p>}
                    <div className="st-editorial__about-list">
                        <article className="st-editorial__about-row">
                            <span className="st-editorial__about-period">What drives my work</span>
                            <ul>
                                {aboutDrives.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </article>
                        {education.length > 0 && (
                            <article className="st-editorial__about-row">
                                <span className="st-editorial__about-period">Education</span>
                                <div className="st-editorial__about-education">
                                    {education.map((item) => (
                                        <p key={item.degree}>
                                            {item.degree} <span>— {item.status}</span>
                                        </p>
                                    ))}
                                </div>
                            </article>
                        )}
                    </div>
                    <p className="st-editorial__about-closing">{closingLine}</p>
                </div>
            </div>
            <Skills />
        </section>
    )
}
