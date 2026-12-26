require('../config/env');
const { default: mongoose } = require('mongoose');
const Skill = require('../model/skill');
const Project = require('../model/project');
const Taxonomy = require('../model/taxonomy');
const SiteContent = require('../model/content');

// One-off update that applies the portfolio's repositioned copy (Full-Stack
// Software Developer · Business Software · AI Integration) to the database:
// hero/about/experience/contact text, the skills list, and each project's
// card fields. Project case-study descriptions, images, links, education,
// phone/location and social links are left untouched.
//
// Dry run (prints what would change): node scripts/update_portfolio_content.js
// Apply:                                node scripts/update_portfolio_content.js --apply
// Use NODE_ENV=production to target the database in .env.production.

const APPLY = process.argv.includes('--apply');

const skillIcon = (id) => `https://skillicons.dev/icons?i=${id}`;
const brandIcon = (id) => `https://cdn.simpleicons.org/${id}`;

const HERO = {
    status: 'Full-Stack Software Developer · Business Software · AI Integration',
    headline: 'I Build Business Software That Solves Real Problems.',
    highlight: 'Real Problems.',
    bio: [
        'I help businesses turn complex workflows and technical challenges into reliable web applications, custom software systems, and practical AI-powered solutions.',
        'From backend architecture to user experience, I focus on building software that works reliably, scales thoughtfully, and solves meaningful problems.',
    ].join('\n\n'),
    roles: ['Business Applications · Custom Software · AI Integration'],
    stats: [],
};

const ABOUT_BIO = [
    "I'm Shahariar, a Software Developer focused on building practical web applications, business systems, and AI-powered solutions.",
    'My development journey has involved working across different areas of technology, from programming fundamentals and backend development to modern frontend applications and system integration.',
    'I work with technologies such as React, Next.js, Express.js, PHP, and WordPress, with additional experience in backend engineering, APIs, databases, and application architecture.',
    'I believe good software development goes beyond writing code. It requires understanding the problem, making thoughtful technical decisions, designing intuitive user experiences, and building systems that remain maintainable as requirements evolve.',
    'My approach combines engineering fundamentals with business-oriented thinking. I aim to understand not only how a system should work, but also why it needs to exist and how it can create practical value.',
].join('\n\n');

const EXPERIENCE = [
    {
        title: 'React Developer',
        company: 'Kodezen',
        period: 'December 2024 – Present',
        summary:
            'Working on WordPress-based products and applications, contributing to frontend development, integrations, and ongoing product improvements.',
        points: [
            'Developing React-based interfaces and application features.',
            'Contributing to GemCRM plugin development.',
            'Working with WordPress and PHP integrations.',
            'Integrating APIs and handling frontend application data.',
            'Contributing to Academy LMS, aBlocks, and storeEngine-related development.',
            'Participating in testing, maintenance, and code review.',
            'Collaborating on technical implementation and development decisions.',
        ],
        technologies: ['React', 'JavaScript', 'WordPress', 'PHP', 'Redux', 'Chakra UI', 'Formik', 'REST APIs'],
    },
];

const CONTACT_INTRO =
    "Have a business challenge, a product idea, or an existing application that needs improvement?\n\nLet's discuss the problem and explore a practical technical solution.";

const SKILLS = [
    ['Frontend Development', [
        ['React.js', skillIcon('react')],
        ['Next.js', skillIcon('nextjs')],
        ['TypeScript', skillIcon('typescript')],
        ['JavaScript', skillIcon('javascript')],
        ['Redux Toolkit', skillIcon('redux')],
        ['Tailwind CSS', skillIcon('tailwindcss')],
        ['Chakra UI', brandIcon('chakraui')],
    ]],
    ['Backend Development', [
        ['Node.js', skillIcon('nodejs')],
        ['Express.js', skillIcon('expressjs')],
        ['PHP', skillIcon('php')],
        ['Laravel', skillIcon('laravel')],
        ['ASP.NET Core', skillIcon('dotnet')],
    ]],
    ['WordPress Development', [
        ['WordPress', skillIcon('wordpress')],
        ['Plugin Development', ''],
        ['PHP Integration', ''],
        ['REST API Integration', ''],
    ]],
    ['Database & API', [
        ['MongoDB', skillIcon('mongodb')],
        ['MySQL', skillIcon('mysql')],
        ['REST APIs', skillIcon('restapi')],
        ['Mongoose', brandIcon('mongoose')],
        ['Swagger / OpenAPI', brandIcon('swagger')],
    ]],
    ['AI & Integration', [
        ['LLM API Integration', ''],
        ['AI-Powered Application Features', ''],
        ['AI-Assisted Workflows', ''],
        ['Third-Party API Integration', ''],
    ]],
    ['Development Tools', [
        ['Git', skillIcon('git')],
        ['GitHub', skillIcon('github')],
        ['Postman', skillIcon('postman')],
        // keeps the logo already uploaded for the old "Claude and other AI tools" skill
        ['OpenAI / AI Development Tools', null],
        ['Browser Developer Tools', ''],
    ]],
];

// keyed by existing slug — only card-level fields change
const PROJECTS = {
    'hisabox-expense-traker': {
        label: 'Hisabox',
        type: 'Business & Financial Management Software',
        category: 'Personal Product',
        seoDescription:
            'A financial management platform designed to help users organize financial activities and manage information through a centralized application.',
    },
    'e-commerce-system': {
        label: 'E-Commerce System',
        type: 'Full-Stack Web Application',
        category: 'Personal Project',
        seoDescription:
            'A full-stack e-commerce application built to explore modern frontend development, backend APIs, authentication, and real-time application functionality.',
        technologies: ['React', 'Express.js', 'MongoDB', 'Redux Toolkit', 'Socket.IO'],
    },
    'vireo-kit': {
        label: 'VireoKit',
        type: 'Developer Product / React Ecosystem',
        category: 'Personal Project',
        seoDescription:
            'A React-focused developer toolkit designed around reusable components and a structured development experience.',
        technologies: ['React', 'JavaScript'],
    },
    'gemcrm-wordpress-crm-marketing-plugin': {
        label: 'GemCRM',
        type: 'WordPress CRM & Marketing Plugin',
        category: 'Professional Team Project',
        seoDescription:
            'Contributed to the development of a WordPress-based CRM and marketing solution, working across React interfaces and WordPress/PHP integration.',
        technologies: ['React', 'WordPress', 'PHP', 'APIs', 'Chakra UI', 'Redux', 'Formik'],
    },
    'shikkhaloy-a-full-stack-school-management-platform': {
        label: 'Shikkhaloy',
        type: 'Education & School Management Platform',
        category: 'Personal Project',
        seoDescription:
            'A school management platform concept designed to organize educational activities through a centralized web application.',
        technologies: ['Next.js', 'TypeScript', 'ASP.NET Core', 'MongoDB', 'Swagger / OpenAPI'],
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
    const user_id = content.user_id;

    console.log('Site content');
    for (const key of Object.keys(HERO)) show(`hero.${key}`, content.hero?.[key], HERO[key]);
    show('about.bio', content.about?.bio, ABOUT_BIO);
    show('about.experience', content.about?.experience, EXPERIENCE);
    show('contact.intro', content.contact?.intro, CONTACT_INTRO);

    // ---- skills ----
    const oldSkills = await Skill.find().sort({ group: 1, createdAt: 1 });
    const aiToolsLogo = oldSkills.find((s) => /claude/i.test(s.name))?.logo || '';
    const newSkills = SKILLS.flatMap(([group, items]) =>
        items.map(([name, logo]) => ({ group, name, logo: logo === null ? aiToolsLogo : logo, level: 70, user_id }))
    );
    console.log(`\nSkills: replace ${oldSkills.length} → ${newSkills.length}`);
    console.log(`  - ${oldSkills.map((s) => `${s.group}: ${s.name}`).join(', ')}`);
    console.log(`  + ${newSkills.map((s) => `${s.group}: ${s.name}`).join(', ')}`);

    // ---- projects ----
    console.log('\nProjects');
    const projects = await Project.find({ slug: { $in: Object.keys(PROJECTS) } });
    const missing = Object.keys(PROJECTS).filter((slug) => !projects.some((p) => p.slug === slug));
    if (missing.length) throw new Error(`Projects not found: ${missing.join(', ')}`);
    for (const project of projects) {
        console.log(` [${project.slug}]`);
        for (const [key, value] of Object.entries(PROJECTS[project.slug])) show(key, project[key], value);
    }

    if (!APPLY) {
        console.log('\nDry run only — re-run with --apply to write these changes.');
        return;
    }

    await SiteContent.updateOne({ _id: content._id }, {
        $set: {
            ...Object.fromEntries(Object.entries(HERO).map(([k, v]) => [`hero.${k}`, v])),
            'about.bio': ABOUT_BIO,
            'about.experience': EXPERIENCE,
            'contact.intro': CONTACT_INTRO,
        },
    });

    await Skill.deleteMany({});
    await Skill.insertMany(newSkills);

    const groups = SKILLS.map(([group]) => group);
    await Taxonomy.deleteMany({ kind: 'skill_group', label: { $nin: groups } });
    const categories = [...new Set(Object.values(PROJECTS).map((p) => p.category))];
    for (const [kind, labels] of [['skill_group', groups], ['project_category', categories]]) {
        for (const label of labels) {
            await Taxonomy.updateOne({ kind, label }, { $setOnInsert: { kind, label, user_id } }, { upsert: true });
        }
    }

    for (const project of projects) {
        await Project.updateOne({ _id: project._id }, { $set: PROJECTS[project.slug] });
    }

    console.log('\nDone.');
};

run()
    .catch((err) => {
        console.error('Failed:', err.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
