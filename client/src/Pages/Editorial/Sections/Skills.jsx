import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchSkills } from '../../../store/slices/skillsSlice'
import Skeleton from '@Component/Skeleton'

// Rendered inside the About section (it isn't in the nav).
// the API sorts skills by group name, which puts "AI & Integration" first;
// show the known groups in reading order and any new ones after them
const GROUP_ORDER = [
    'Frontend Development',
    'Backend Development',
    'WordPress Development',
    'Database & API',
    'AI & Integration',
    'Development Tools',
]

const groupRank = (group) => {
    const index = GROUP_ORDER.indexOf(group)
    return index === -1 ? GROUP_ORDER.length : index
}

// Concept skills (e.g. "LLM API Integration") have no brand logo, so they get
// a generic line icon picked by group instead of an empty slot.
const fallbackIcons = {
    ai: (
        <>
            <path d="M12 3.5 13.6 8.4 18.5 10 13.6 11.6 12 16.5 10.4 11.6 5.5 10 10.4 8.4Z" />
            <path d="M18 15.5 18.7 17.3 20.5 18 18.7 18.7 18 20.5 17.3 18.7 15.5 18 17.3 17.3Z" />
        </>
    ),
    plug: (
        <>
            <path d="M9 3.5v4M15 3.5v4" />
            <path d="M6.5 7.5h11V11a5.5 5.5 0 0 1-11 0Z" />
            <path d="M12 16.5v4" />
        </>
    ),
    tool: <path d="M14.5 4.5a4 4 0 0 0-4.9 5.2L4 15.3 6.7 18l5.6-5.6a4 4 0 0 0 5.2-4.9l-2.4 2.4-2.3-.7-.7-2.3Z" />,
    code: <path d="m8.5 7.5-4.5 4.5 4.5 4.5M15.5 7.5l4.5 4.5-4.5 4.5" />,
}

const fallbackIconFor = (group = '') => {
    if (/\bAI\b/i.test(group)) return fallbackIcons.ai
    if (/wordpress/i.test(group)) return fallbackIcons.plug
    if (/tool/i.test(group)) return fallbackIcons.tool
    return fallbackIcons.code
}

// Skills at or above this level (admin-adjustable) are shown as primary
const PRIMARY_LEVEL = 80

const tierSkills = (skills) => {
    // stable sort keeps the API's order within each group
    const ordered = [...skills].sort((a, b) => groupRank(a.group) - groupRank(b.group))
    return [
        { label: 'Primary', items: ordered.filter((skill) => skill.level >= PRIMARY_LEVEL) },
        { label: 'Supporting', items: ordered.filter((skill) => !(skill.level >= PRIMARY_LEVEL)) },
    ].filter((tier) => tier.items.length > 0)
}

export const Skills = () => {
    const dispatch = useDispatch()
    const skills = useSelector((state) => state.skills.items)
    const status = useSelector((state) => state.skills.status)
    const loaded = useSelector((state) => state.skills.loaded)

    useEffect(() => {
        dispatch(fetchSkills())
    }, [dispatch])

    const tiers = tierSkills(skills)

    if (!loaded && status !== 'failed') {
        return (
            <div id="sec-skill" className="st-editorial__subsection st-editorial__skills">
                <p className="st-editorial__eyebrow">Technical Expertise</p>
                <h3 className="st-editorial__subheading">Technologies I Work With</h3>
                <div className="st-editorial__skills-list">
                    {[1, 2, 3].map((row) => (
                        <div className="st-editorial__skills-row st-editorial__skeleton-group" key={row}>
                            <Skeleton width="140px" height="1.1em" />
                            <div className="st-editorial__skeleton-row">
                                {[1, 2, 3, 4].map((chip) => (
                                    <Skeleton key={chip} className="st-editorial__skeleton-chip" />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div id="sec-skill" className="st-editorial__subsection st-editorial__skills">
            <p className="st-editorial__eyebrow">Technical Expertise</p>
            <h3 className="st-editorial__subheading">Technologies I Work With</h3>

            {status === 'failed' && <p className="st-editorial__skills-status">Couldn't load skills — try again shortly.</p>}
            {status !== 'failed' && tiers.length === 0 && (
                <p className="st-editorial__skills-status">No skills added yet.</p>
            )}

            <div className="st-editorial__skills-list">
                {tiers.map((tier) => (
                    <div className="st-editorial__skills-row" key={tier.label}>
                        <h3>
                            {tier.label} <span>({tier.items.length})</span>
                        </h3>
                        <div className="st-editorial__skills-chips">
                            {tier.items.map((skill) => (
                                <span
                                    key={skill._id}
                                    className="st-editorial__skill-chip"
                                >
                                    {skill.logo ? (
                                        <img src={skill.logo} alt="" loading="lazy" />
                                    ) : (
                                        <svg
                                            className="st-editorial__skill-icon"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                        >
                                            {fallbackIconFor(skill.group)}
                                        </svg>
                                    )}
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
