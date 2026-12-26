// Static copy for the parts that aren't admin-editable (Services and the How
// I Work timeline, the hero trust indicators, the About "What drives my work"
// list and closing line, featured insights and contact project types).
// Hero/About/Contact text, experience, skills and projects live in the
// database instead.

export const trustIndicators = [
    'Full-Stack Development',
    'Business-Focused Solutions',
    'Engineering Fundamentals',
    'AI-Powered Applications',
]

export const closingLine =
    'My goal is not simply to deliver code, but to build software that serves a real purpose.'

export const aboutDrives = [
    'Solving real-world technical and business problems.',
    'Building reliable and maintainable applications.',
    'Designing intuitive, user-centered experiences.',
    'Exploring practical AI integration and automation.',
    'Continuously improving engineering knowledge and development practices.',
]

export const services = [
    {
        title: 'Custom Web Applications',
        description: 'Business applications built around your workflows — from MVP to full product.',
        deliverables: [
            'Business apps, SaaS products and MVPs',
            'Admin dashboards and CRM systems',
            'Authentication and role-based access',
            'React / Next.js frontends with Express.js APIs',
        ],
    },
    {
        title: 'AI Integration & Automation',
        description: 'Practical AI features and automation added to new or existing software.',
        deliverables: [
            'LLM API integration',
            'AI-powered business workflows',
            'Document processing and data extraction',
            'Custom automation systems',
        ],
    },
    {
        title: 'WordPress & PHP Development',
        description: 'Custom functionality and plugins for WordPress-based products.',
        deliverables: [
            'Plugin development',
            'Custom WordPress functionality',
            'React and PHP integration',
            'Maintenance and troubleshooting',
        ],
    },
    {
        title: 'Integration & Improvement',
        description: 'Connecting systems, and improving software that already exists.',
        deliverables: [
            'Third-party API and webhook integration',
            'Data synchronization between services',
            'Bug fixing and performance optimization',
            'Refactoring and new feature development',
        ],
    },
]

export const processSteps = [
    { title: 'Understand', description: 'Requirements, users and goals' },
    { title: 'Plan', description: 'Architecture, scope and priorities' },
    { title: 'Design', description: 'Interfaces that fit the workflow' },
    { title: 'Develop', description: 'Frontend, backend, APIs and data' },
    { title: 'Test & Improve', description: 'Edge cases, fixes and reliability' },
    { title: 'Deploy & Support', description: 'Launch and agreed maintenance' },
]

// shown first in Insights, in this order; other posts sit behind "View All Insights"
export const featuredInsightSlugs = [
    'core-engineering-vs-ai-context',
    'claude-code-git-worktree-the-workflow-that-made-multi-task-development-easier',
    'understanding-react-reconciliation-the-performance-boss',
]

export const projectTypes = [
    'Custom Web Application',
    'AI Integration & Automation',
    'WordPress & PHP Development',
    'Integration or Improvement',
    'Something else',
]
