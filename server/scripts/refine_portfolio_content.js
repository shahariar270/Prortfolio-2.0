require('../config/env');
const { default: mongoose } = require('mongoose');
const Skill = require('../model/skill');
const Project = require('../model/project');
const SiteContent = require('../model/content');

// Second content pass: shorter hero and About copy, a more readable Kodezen
// experience entry, primary/supporting skill tiers (via `level`), and the
// Problem / Solution / Contribution / Evidence card copy for each project —
// condensed from each project's existing case study. Case studies, images,
// links and everything else are left untouched.
//
// Dry run (prints what would change): node scripts/refine_portfolio_content.js
// Apply:                                node scripts/refine_portfolio_content.js --apply
// Use NODE_ENV=production to target the database in .env.production.

const APPLY = process.argv.includes('--apply');

const HERO_BIO =
    'I help businesses turn complex workflows into reliable web applications, custom software, and practical AI-powered solutions.';

const ABOUT_BIO = [
    "I'm Shahariar, a Full-Stack Software Developer building practical web applications, business systems, and AI-powered solutions.",
    'I work mainly with React, Next.js, Express.js, PHP, and WordPress — across frontends, backends, APIs, databases, and application architecture.',
    'I start by understanding the problem and why the system needs to exist, then build software that stays maintainable as requirements evolve.',
].join('\n\n');

// points use "Lead — detail"; the site bolds the lead
const KODEZEN = {
    summary:
        "React Developer on Kodezen's WordPress product team, working across frontend features, integrations, and ongoing product improvements.",
    points: [
        'GemCRM — Building React interfaces and features for the WordPress CRM & marketing plugin.',
        'WordPress & PHP — Connecting React frontends with WordPress and PHP functionality.',
        'APIs & data — Integrating REST APIs and managing frontend application data.',
        'Product suite — Contributing to Academy LMS, aBlocks, and storeEngine.',
        'Quality — Testing, maintenance, and code review with the team.',
        'Technical decisions — Taking part in feature planning and implementation discussions.',
    ],
};

// level >= 80 renders as "Primary" on the site; everything else "Supporting"
const PRIMARY_LEVEL = 90;
const SUPPORTING_LEVEL = 60;
const PRIMARY_SKILLS = [
    'React.js',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Express.js',
    'PHP',
    'WordPress',
    'MongoDB',
    'REST APIs',
];

const PROJECTS = {
    'hisabox-expense-traker': {
        problem: 'Tracking income, expenses and reports — plus SaaS needs like workspaces, plans and trials — usually means juggling separate tools.',
        solution: 'A MERN finance platform with transactions, categories, monthly and yearly reports, workspaces, and server-enforced plan and trial access.',
        contribution: 'Sole developer — designed the REST API, JWT auth and super-admin layer, and built the React + Redux frontend.',
        evidence: 'Live Product',
    },
    'e-commerce-system': {
        problem: 'Guest checkout invites fake orders, and store admins need to know about new orders the moment they happen.',
        solution: 'Email-verified guest checkout, Socket.IO order notifications, and one React app serving customers and admins through role-based rendering.',
        contribution: 'Built it independently — frontend, Express API, MongoDB, JWT and Google OAuth, and deployment.',
        evidence: 'Live Demo',
    },
    'vireo-kit': {
        problem: 'Three React apps shared the same UI patterns but no code, so every fix had to be repeated and the components drifted apart.',
        solution: 'A themeable React + SCSS component library with design tokens and runtime light/dark theming, published on npm.',
        contribution: 'Sole engineer — architecture, token system, components, accessibility, Storybook, docs site and the npm publish pipeline.',
        evidence: 'Published on npm',
    },
    'gemcrm-wordpress-crm-marketing-plugin': {
        problem: 'WordPress businesses need customer and email-marketing workflows inside the WordPress ecosystem.',
        solution: 'GemCRM — a WordPress CRM and email-marketing plugin developed by the Kodezen team.',
        contribution: 'Team contributor — React UI and features, WordPress/PHP and API integration, bug fixes, testing and code review.',
        evidence: 'WordPress.org Listing',
    },
    'shikkhaloy-a-full-stack-school-management-platform': {
        problem: 'School workflows — users, classes, assignments, submissions and grading — are hard to keep consistent across separate tools.',
        solution: 'A centralized platform with role-based experiences for administrators, teachers and students.',
        contribution: 'Built full-stack — ASP.NET Core API, Next.js + TypeScript frontend, MongoDB, JWT auth, backend tests and container config.',
        evidence: 'Live Demo',
    },
};

const show = (label, before, after) => {
    const b = JSON.stringify(before);
    const a = JSON.stringify(after);
    if (b === a) return;
    console.log(`  ${label}:\n    - ${b}\n    + ${a}`);
};

const run = async () => {
    await mongoose.connect(process.env.DB_URL, { serverSelectionTimeoutMS: 15_000 });
    console.log(`${APPLY ? 'APPLYING' : 'DRY RUN'} against ${mongoose.connection.host}/${mongoose.connection.name}\n`);

    // ---- site content ----
    const content = await SiteContent.findOne();
    if (!content) throw new Error('No SiteContent document found');
    const experience = (content.about?.experience || []).map((e) => e.toObject());
    const kodezenIndex = experience.findIndex((e) => /kodezen/i.test(e.company));
    if (kodezenIndex === -1) throw new Error('Kodezen experience entry not found');
    const nextExperience = experience.map((e, i) => (i === kodezenIndex ? { ...e, ...KODEZEN } : e));

    console.log('Site content');
    show('hero.bio', content.hero?.bio, HERO_BIO);
    show('about.bio', content.about?.bio, ABOUT_BIO);
    show('about.experience[kodezen].summary', experience[kodezenIndex].summary, KODEZEN.summary);
    show('about.experience[kodezen].points', experience[kodezenIndex].points, KODEZEN.points);

    // ---- skill tiers ----
    const skills = await Skill.find();
    const missing = PRIMARY_SKILLS.filter((name) => !skills.some((s) => s.name === name));
    if (missing.length) throw new Error(`Primary skills not found: ${missing.join(', ')}`);
    const levelFor = (skill) => (PRIMARY_SKILLS.includes(skill.name) ? PRIMARY_LEVEL : SUPPORTING_LEVEL);
    console.log('\nSkills');
    console.log(`  primary (${PRIMARY_LEVEL}): ${PRIMARY_SKILLS.join(', ')}`);
    console.log(`  supporting (${SUPPORTING_LEVEL}): ${skills.filter((s) => !PRIMARY_SKILLS.includes(s.name)).map((s) => s.name).join(', ')}`);

    // ---- projects ----
    console.log('\nProjects');
    const projects = await Project.find({ slug: { $in: Object.keys(PROJECTS) } });
    const missingProjects = Object.keys(PROJECTS).filter((slug) => !projects.some((p) => p.slug === slug));
    if (missingProjects.length) throw new Error(`Projects not found: ${missingProjects.join(', ')}`);
    for (const project of projects) {
        console.log(` [${project.slug}]`);
        for (const [key, value] of Object.entries(PROJECTS[project.slug])) show(key, project[key], value);
    }

    if (!APPLY) {
        console.log('\nDry run only — re-run with --apply to write these changes.');
        return;
    }

    await SiteContent.updateOne({ _id: content._id }, {
        $set: { 'hero.bio': HERO_BIO, 'about.bio': ABOUT_BIO, 'about.experience': nextExperience },
    });
    for (const skill of skills) {
        await Skill.updateOne({ _id: skill._id }, { $set: { level: levelFor(skill) } });
    }
    for (const project of projects) {
        await Project.updateOne({ _id: project._id }, { $set: PROJECTS[project.slug] });
    }

    console.log('\nDone.');
};

if (require.main === module) {
    run()
        .catch((err) => {
            console.error('Failed:', err.message);
            process.exitCode = 1;
        })
        .finally(() => mongoose.disconnect());
}

module.exports = { HERO_BIO, ABOUT_BIO, KODEZEN, PRIMARY_SKILLS, PRIMARY_LEVEL, SUPPORTING_LEVEL, PROJECTS };
