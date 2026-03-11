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
        avatar: "👨‍💻",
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
        { name: "Français", level: "Natif", flag: "🇫🇷" },
        { name: "Anglais", level: "Courant (C1)", flag: "🇬🇧" },
        { name: "Espagnol", level: "Intermédiaire (B2)", flag: "🇪🇸" }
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
        "🚀 Nouvelles technologies",
        "📱 Tech startups",
        "🎮 Game development",
        "📚 Lecture tech",
        "🏋️ Fitness",
        "✈️ Voyages"
    ]
};

