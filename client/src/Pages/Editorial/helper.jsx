export const sections = [
    { label: 'Home', id: 'sec-home', icon: 'home' },
    { label: 'About', id: 'sec-about', icon: 'about' },
    { label: 'Services', id: 'sec-services', icon: 'services' },
    // `short` replaces the label on the mobile bottom bar, where 7 items leave ~45px each
    { label: 'Projects', short: 'Work', id: 'sec-project', icon: 'skills' },
    { label: 'Experience', short: 'Career', id: 'sec-experience', icon: 'work' },
    { label: 'Insights', id: 'sec-blog', icon: 'notes' },
    { label: 'Contact', id: 'sec-contact', icon: 'contact' },
]

export const projectTabs = [
    { label: 'All', value: 'all' },
    { label: 'Web Design', value: 'design' },
    { label: 'Web Development', value: 'development' },
]

export const sectionSeo = {
    'sec-home': {
        title: null,
        description:
            'Shahariar (shahariar270) — Full-Stack Software Developer building business applications, custom software, and practical AI-powered solutions.',
    },
    'sec-about': {
        title: 'About',
        description:
            'About Shahariar — a software developer building practical web applications, business systems, and AI-powered solutions with React, Next.js, Express.js, PHP, and WordPress.',
    },
    'sec-services': {
        title: 'Services',
        description:
            'Custom web application development, AI integration and automation, full-stack development, WordPress and PHP development, API integration, and existing application improvement.',
    },
    'sec-skill': {
        title: 'Technical Expertise',
        description:
            'Technologies Shahariar works with — React, Next.js, TypeScript, Node.js, Express.js, PHP, Laravel, ASP.NET Core, WordPress, MongoDB, MySQL, and LLM API integration.',
    },
    'sec-project': {
        title: 'Projects',
        description:
            'Selected work and engineering projects by Shahariar — Hisabox, E-Commerce System, VireoKit, GemCRM, and Shikkhaloy.',
    },
    'sec-experience': {
        title: 'Experience',
        description:
            'Professional experience of Shahariar — React Developer at Kodezen, working on WordPress-based products, GemCRM, and integrations.',
    },
    'sec-blog': {
        title: 'Insights',
        description:
            'Technical insights on software engineering, AI and automation, backend architecture, and frontend development.',
    },
    'sec-contact': {
        title: 'Contact',
        description:
            'Have a business challenge, a product idea, or an existing application that needs improvement? Discuss your project with Shahariar.',
    },
}
