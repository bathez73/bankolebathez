/**
 * =====================================================
 * DONNÉES - RESUME / CV
 * =====================================================
 * Données du CV : expérience, compétences, formation
 */

module.exports = {
    profile: {
        name: "Bathez Bankole",
        title: "Consultant Business Management & Développeur Full Stack IA",
        summary: "Expert en solutions digitales et entrepreneur, j'accompagne les entreprises dans leur transformation technologique. Spécialisé dans le Scaling via l'IA, je conçois des systèmes automatisés (Business OS) qui optimisent la productivité. Passionné par l'innovation, je combine compétences techniques et sens du business pour créer de la valeur tangible.",
        location: "Cotonou, Bénin",
        email: "bathezb@gmail.com",
        phone: "+229 52 52 79 13",
        website: "https://novenetech.vercel.app",
        linkedin: "https://www.linkedin.com/in/mr-bankole",
        github: "https://github.com/bathezb",
        availability: "Disponible pour missions"
    },

    experience: [
        {
            id: "exp-1",
            title: "CEO & Consultant Lead Tech",
            company: "Dev Academy / Bathez Bankole Consulting",
            location: "Cotonou, Bénin",
            startDate: "2024",
            endDate: "Présent",
            current: true,
            description: "Accompagnement de 50+ entrepreneurs dans l'automatisation via l'IA. Conception de Business OS sur-mesure.",
            highlights: [
                "Réduction du temps opérationnel de 40% pour les PME",
                "Automatisation des workflows avec LLMs et Supabase",
                "Formation et mentorat de porteurs de projets tech"
            ],
            technologies: ["Next.js 15", "Supabase", "APIs LLM", "Notion API", "Python"]
        },
        {
            id: "exp-2",
            title: "Coordonnateur Technique & Digital Manager",
            company: "Mighty Man Empire (ONG)",
            location: "Cotonou, Bénin",
            startDate: "2025",
            endDate: "Présent",
            current: true,
            description: "Digitalisation des processus de collecte et gestion d'équipes pluridisciplinaires.",
            highlights: [
                "Digitalisation complète des processus internes",
                "Gestion d'équipes pluridisciplinaires"
            ],
            technologies: ["Google Workspace", "Notion", "Web Apps"]
        },
        {
            id: "exp-3",
            title: "Développeur Full Stack (Freelance)",
            company: "Projets Agro-Track & Quotes SaaS",
            location: "Remote",
            startDate: "2022",
            endDate: "2024",
            current: false,
            description: "Développement complet d'applications web pour l'agriculture et la gestion commerciale.",
            highlights: [
                "Livraison de 2 produits SaaS de A à Z",
                "Gestion autonome client, délais et déploiement"
            ],
            technologies: ["React", "PHP", "MySQL", "Tailwind CSS"]
        },
        {
            id: "exp-4",
            title: "Conseiller Client / Téléconseiller",
            company: "GLOW CONTACT BENIN",
            location: "Cotonou, Bénin",
            startDate: "Octobre 2024",
            endDate: "Présent",
            current: true,
            description: "Conseil client et relation commerciale en centre d'appel.",
            highlights: ["Gestion d'un portefeuille client actif", "Communication professionnelle multicanal"],
            technologies: []
        }
    ],

    skills: {
        frontend: [
            { name: "HTML5/CSS3", level: 95 },
            { name: "JavaScript", level: 90 },
            { name: "React", level: 95 },
            { name: "Next.js", level: 85 },
            { name: "Vue.js", level: 85 },
            { name: "Nuxt.js", level: 80 }
        ],
        backend: [
            { name: "Node.js", level: 90 },
            { name: "Express.js", level: 85 },
            { name: "PHP", level: 80 },
            { name: "Laravel", level: 75 },
            { name: "Python", level: 80 }
        ],
        database: [
            { name: "MySQL", level: 85 },
            { name: "MongoDB", level: 80 },
            { name: "PostgreSQL", level: 85 },
            { name: "Supabase", level: 80 }
        ],
        design: [
            { name: "Figma", level: 90 },
            { name: "Adobe XD", level: 80 },
            { name: "UI/UX Design", level: 85 },
            { name: "Responsive Design", level: 95 },
            { name: "Motion Design", level: 70 }
        ],
        devops: [
            { name: "Git / GitHub", level: 95 },
            { name: "Docker / Kubernetes", level: 75 },
            { name: "AWS / Cloud", level: 80 },
            { name: "CI/CD", level: 85 },
            { name: "Linux Server", level: 75 }
        ],
        soft: [
            "Gestion de projet",
            "Communication",
            "Travail d'équipe",
            "Résolution de problèmes",
            "Gestion client",
            "Agile / Scrum"
        ]
    },

    education: [
        {
            id: "edu-1",
            degree: "Master en Développeur Full Stack",
            school: "École Supérieure d'Informatique",
            location: "Paris",
            year: "2016",
            description: "Spécialisation en développement web et architecture logicielle"
        },
        {
            id: "edu-2",
            degree: "Licence en Informatique",
            school: "Université Paris Cité",
            location: "Paris",
            year: "2014",
            description: "Formation généraliste en informatique"
        },
        {
            id: "edu-3",
            degree: "Baccalauréat Scientifique",
            school: "Lycée Louis-le-Grand",
            location: "Paris",
            year: "2011",
            description: "Spécialisation Mathématiques"
        }
    ],

    languages: [
        { name: "Français", level: "Natif", flag: '<svg viewBox="0 0 24 24" style="width: 24px; height: 24px;"><path d="M0 0h24v24H0z" fill="#ed2939"/><path d="M0 0h8v24H0z" fill="#002495"/><path d="M16 0h8v24h-8z" fill="#fff"/></svg>' },
        { name: "Anglais", level: "Courant (C1)", flag: '<svg viewBox="0 0 24 24" style="width: 24px; height: 24px;"><path d="M0 0h24v24H0z" fill="#012169"/><path d="M0 0l12 9-12 9V0zm24 0l-12 9 12 9V0z" fill="#fff"/><path d="M0 0h3v24H0zm21 0h3v24h-3zM0 10.5h24v3H0z" fill="#fff"/><path d="M0 10.5h24v3H0zM0 0h2v24H0zm22 0h2v24h-2zM0 11.5h24v1H0z" fill="#cf142b"/><path d="M4.5 0h15v7h-15zm0 17h15v7h-15z" fill="#fff"/><path d="M6.5 0h11v3h-11zm0 21h11v3h-11z" fill="#cf142b"/></svg>' },
        { name: "Espagnol", level: "Intermédiaire (B2)", flag: '<svg viewBox="0 0 24 24" style="width: 24px; height: 24px;"><path d="M0 0h24v24H0z" fill="#c60b1e"/><path d="M0 6h24v12H0z" fill="#ffc400"/></svg>' }
    ],

    certifications: [
        {
            id: "cert-1",
            name: "IA for Productivity",
            issuer: "Formation en ligne",
            date: "2024",
            credentialId: "IAP-2024"
        },
        {
            id: "cert-2",
            name: "Digital Marketing Specialist",
            issuer: "Certification professionnelle",
            date: "2024",
            credentialId: "DMS-2024"
        },
        {
            id: "cert-3",
            name: "Porteur de Projet — Cyber-Hub Bénin-France",
            issuer: "Cyber-Hub International",
            date: "2024",
            credentialId: "CH-BF-2024"
        }
    ],

    interests: [
        '<svg viewBox="0 0 24 24" style="width: 16px; height: 16px; fill: #64c8ff;"><path d="M4.5 18.5h15v-2h-15v2zm0-10h15v-2h-15v2zm1.5 5h12v-2H6v2z"/></svg> Nouvelles technologies',
        '<svg viewBox="0 0 24 24" style="width: 16px; height: 16px; fill: #64c8ff;"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.09-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg> Tech startups',
        '<svg viewBox="0 0 24 24" style="width: 16px; height: 16px; fill: #64c8ff;"><path d="M21 6H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-10 7H8v3H6v-3H3v-2h3V8h2v3h3v2zm4.5 2c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4-3c-.83 0-1.5-.67-1.5-1.5S18.67 9 19.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg> Game development',
        '<svg viewBox="0 0 24 24" style="width: 16px; height: 16px; fill: #64c8ff;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg> Lecture tech',
        '<svg viewBox="0 0 24 24" style="width: 16px; height: 16px; fill: #64c8ff;"><path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/></svg> Fitness',
        '<svg viewBox="0 0 24 24" style="width: 16px; height: 16px; fill: #64c8ff;"><path d="M21 13v6h-2v-4h-2v4H7v-4H5v4H3v-6H1v-2h2V8h2V6h2V4h6v2h2v2h2v3h2v2h-2z"/></svg> Voyages'
    ]
};

