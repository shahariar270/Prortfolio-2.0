// Static copy for the parts that aren't admin-editable (Services and How I
// Work, plus the hero trust indicators and the About "What drives my work"
// list and closing line). Hero/About/Contact
// text, experience, skills and projects live in the database instead.

export const GITHUB_URL = 'https://github.com/shahariar270'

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
        title: 'Custom Web Application Development',
        description: 'Building tailored web applications around specific business workflows and requirements.',
        deliverables: [
            'Custom business applications',
            'SaaS platforms and MVPs',
            'Admin dashboards',
            'CRM and management systems',
            'User authentication and role-based access',
            'Responsive application interfaces',
        ],
    },
    {
        title: 'AI Integration & Automation',
        description: 'Integrating practical AI capabilities into existing applications and new software products.',
        deliverables: [
            'LLM API integration',
            'AI-powered business workflows',
            'Intelligent document processing',
            'Data extraction and classification',
            'AI-assisted application features',
            'Custom automation systems',
        ],
    },
    {
        title: 'Full-Stack Development',
        description: 'Developing complete web applications across frontend, backend, APIs, and databases.',
        deliverables: [
            'React and Next.js applications',
            'Express.js backend development',
            'REST API development',
            'Database integration',
            'Authentication systems',
            'Application architecture',
        ],
    },
    {
        title: 'WordPress & PHP Development',
        description: 'Building and extending WordPress-based products and business solutions.',
        deliverables: [
            'Custom WordPress functionality',
            'Plugin development',
            'React and PHP integration',
            'API integrations',
            'Existing website improvements',
            'Maintenance and troubleshooting',
        ],
    },
    {
        title: 'API & System Integration',
        description: 'Connecting applications, services, and business tools through reliable integrations.',
        deliverables: [
            'Third-party API integration',
            'Backend service integration',
            'Data synchronization',
            'Authentication integration',
            'Webhook-based workflows',
            'Integration troubleshooting',
        ],
    },
    {
        title: 'Existing Application Improvement',
        description: 'Improving existing software through technical analysis and targeted development.',
        deliverables: [
            'Bug investigation and resolution',
            'Backend improvements',
            'Performance optimization',
            'Security-focused improvements',
            'Code refactoring',
            'Feature development',
        ],
    },
]

export const processSteps = [
    {
        title: 'Understand',
        description: 'Understand the business requirements, existing challenges, users, and desired outcomes.',
    },
    {
        title: 'Plan',
        description: 'Define the solution, technical architecture, development scope, and implementation priorities.',
    },
    {
        title: 'Design',
        description: 'Create intuitive interfaces and user experiences aligned with actual workflows.',
    },
    {
        title: 'Develop',
        description: 'Build the frontend, backend, APIs, database integrations, and required functionality.',
    },
    {
        title: 'Test & Improve',
        description: 'Validate functionality, handle edge cases, troubleshoot issues, and improve reliability.',
    },
    {
        title: 'Deploy & Support',
        description: 'Prepare the application for deployment and provide agreed maintenance and improvements.',
    },
]
