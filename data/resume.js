/**
 * =====================================================
 * DONNÉES - RESUME / CV
 * =====================================================
 * Données du CV : expérience, compétences, formation
 */

module.exports = {
    profile: {
        name: "Bathez",
        title: "Développeur Full Stack & Designer Digital",
        summary: "Passionné par la création d'expériences digitales innovantes, j'aide les entreprises à transformer leur présence en ligne. Avec une expertise en développement web, design UI/UX et stratégie digitale, je crée des solutions qui génèrent des résultats mesurables.",
        location: "France",
        email: "contact@bathez.fr",
        phone: "+33 6 XX XX XX XX",
        website: "https://bathez.fr",
        linkedin: "https://linkedin.com/in/bathez",
        github: "https://github.com/bathez",
        avatar: '<svg viewBox="0 0 24 24" style="width: 100%; height: 100%; fill: #64c8ff;"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>',
        availability: "Disponible pour missions"
    },

    experience: [
        {
            id: "exp-1",
            title: "Lead Développeur Full Stack",
            company: "TechVision Agency",
            location: "Paris, France",
            startDate: "2022",
            endDate: "Présent",
            current: true,
            description: "Direction technique de projets web complexes pour clients grands comptes. Encadrement d'une équipe de 5 développeurs.",
            highlights: [
                "Augmentation de 150% de la performance des applications clients",
                "Mise en place d'architecture microservices",
                "Réduction des coûts d'infrastructure de 40%"
            ],
            technologies: ["React", "Node.js", "TypeScript", "AWS", "Docker"]
        },
        {
            id: "exp-2",
            title: "Développeur Senior & Designer UI/UX",
            company: "Digital Creators",
            location: "Lyon, France",
            startDate: "2020",
            endDate: "2022",
            current: false,
            description: "Création d'interfaces utilisateur modernes et développement front-end pour startups et PME.",
            highlights: [
                "Conception et développement de 25+ sites web",
                "Augmentation moyenne du taux de conversion de 89%",
                "Design system créé pour标准化 des processus"
            ],
            technologies: ["Vue.js", "Figma", "React", "Tailwind CSS", "Firebase"]
        },
        {
            id: "exp-3",
            title: "Développeur Web Full Stack",
            company: "StartUp Innovation",
            location: "Remote",
            startDate: "2018",
            endDate: "2020",
            current: false,
            description: "Développement complet d'applications web et mobiles pour une startup en croissance.",
            highlights: [
                "Lancement de 3 produits SaaS",
                "Scale de l'infrastructure de 100 à 10k utilisateurs",
                "Implémentation de fonctionnalités AI/ML"
            ],
            technologies: ["JavaScript", "Python", "Django", "React Native", "PostgreSQL"]
        },
        {
            id: "exp-4",
            title: "Freelance - Développeur Web",
            company: "Indépendant",
            location: "France",
            startDate: "2016",
            endDate: "2018",
            current: false,
            description: "Création de sites web et applications pour petits clients locaux.",
            highlights: [
                "30+ projets delivered",
                "Note clients: 4.9/5",
                "Spécialisation e-commerce"
            ],
            technologies: ["HTML/CSS", "JavaScript", "WordPress", "PHP", "MySQL"]
        }
    ],

    skills: {
        frontend: [
            { name: "React / React Native", level: 95 },
            { name: "Vue.js / Nuxt", level: 85 },
            { name: "TypeScript", level: 90 },
            { name: "HTML5 / CSS3 / Sass", level: 95 },
            { name: "Tailwind CSS", level: 90 },
            { name: "Next.js", level: 85 }
        ],
        backend: [
            { name: "Node.js / Express", level: 90 },
            { name: "Python / Django", level: 80 },
            { name: "PHP / Laravel", level: 75 },
            { name: "PostgreSQL / MongoDB", level: 85 },
            { name: "GraphQL", level: 80 },
            { name: "REST API Design", level: 90 }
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
            degree: "Master en Ingénierie Logicielle",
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
            name: "AWS Certified Solutions Architect",
            issuer: "Amazon Web Services",
            date: "2023",
            credentialId: "AWS-SA-XXXXX"
        },
        {
            id: "cert-2",
            name: "Google UX Design Certificate",
            issuer: "Google",
            date: "2022",
            credentialId: "GUX-XXXXX"
        },
        {
            id: "cert-3",
            name: "Meta Front-End Developer",
            issuer: "Meta",
            date: "2021",
            credentialId: "MFD-XXXXX"
        },
        {
            id: "cert-4",
            name: "Professional Scrum Master I",
            issuer: "Scrum.org",
            date: "2020",
            credentialId: "PSM-XXXXX"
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

