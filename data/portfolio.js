/**
 * =====================================================
 * DONNÉES - PORTFOLIO / PROJETS
 * =====================================================
 * Tous les projets du portfolio
 */

module.exports = [
    {
        id: "lvh-bj",
        title: "lvh.bj",
        description: "Site web développé pour lvh.bj, une entreprise basée au Bénin.",
        category: "Site Web",
        categories: ["web"],
        image: '<svg viewBox="0 0 24 24" style="width: 100%; height: 100%; fill: #64c8ff;"><path d="M20 3H4c-1.11 0-2 .89-2 2v12c0 1.1.89 2 2 2h4v2h8v-2h4c1.1 0 1.99-.9 1.99-2L22 5c0-1.11-.9-2-2-2zm0 14H4V5h16v12z"/></svg>',
        technologies: ["HTML", "CSS", "JavaScript"],
        link: "https://lvh.bj",
        featured: true,
        date: "2025"
    },
    {
        id: "ecommerce-fashion",
        title: "E-Commerce Fashion",
        description: "Plateforme de vente en ligne complète avec système de paiement intégré et gestion d'inventaire.",
        category: "Site Web",
        categories: ["web", "branding"],
        image: '<svg viewBox="0 0 24 24" style="width: 100%; height: 100%; fill: #64c8ff;"><path d="M20 3H4c-1.11 0-2 .89-2 2v12c0 1.1.89 2 2 2h4v2h8v-2h4c1.1 0 1.99-.9 1.99-2L22 5c0-1.11-.9-2-2-2zm0 14H4V5h16v12z"/></svg>',
        stats: {
            conversion: "+340%",
            revenue: "50k€/mois"
        },
        technologies: ["Shopify", "React", "Stripe", "Analytics"],
        link: "#",
        featured: true,
        date: "2023"
    },
    {
        id: "app-reservation",
        title: "App de Réservation",
        description: "Application mobile pour la réservation de services avec système de notation et de paiement.",
        category: "Application Mobile",
        categories: ["mobile"],
        image: '<svg viewBox="0 0 24 24" style="width: 100%; height: 100%; fill: #64c8ff;"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.09-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>',
        stats: {
            users: "25k",
            rating: "4.8/5"
        },
        technologies: ["React Native", "Firebase", "Stripe"],
        link: "#",
        featured: true,
        date: "2024"
    },
    {
        id: "agence-immobiliere",
        title: "Agence Immobilière Digitale",
        description: "Plateforme immobilière avec visite virtuelle 3D et système de gestion leads automatisé.",
        category: "Site Corporate",
        categories: ["web"],
        image: '<svg viewBox="0 0 24 24" style="width: 100%; height: 100%; fill: #64c8ff;"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 2h-2v2h2V5zm0 4h-2v2h2V9zm0 4h-2v2h2v-2zm-4-8h-2v2h2V5zm0 4h-2v2h2V9zm0 4h-2v2h2v-2zm-4-8h-2v2h2V5zm0 4h-2v2h2V9zm0 4h-2v2h2v-2z"/></svg>',
        stats: {
            leads: "+280%",
            visitors: "120k/mois"
        },
        technologies: ["Vue.js", "Three.js", "Node.js", "MongoDB"],
        link: "#",
        featured: false,
        date: "2023"
    },
    {
        id: "identite-startup-tech",
        title: "Identité Startup Tech",
        description: "Création de l'identité visuelle complète pour une startup tech en levée de fonds.",
        category: "Branding Complet",
        categories: ["branding"],
        image: '<svg viewBox="0 0 24 24" style="width: 100%; height: 100%; fill: #64c8ff;"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
        stats: {
            assets: "50+",
            funding: "2.5M$"
        },
        technologies: ["Figma", "Illustrator", "Brand Guidelines"],
        link: "#",
        featured: true,
        date: "2023"
    },
    {
        id: "marketplace-artisans",
        title: "Marketplace Artisans",
        description: "Marketplace connectant artisans et clients avec système de commission et gestion multicurrences.",
        category: "E-Commerce",
        categories: ["ecommerce"],
        image: '<svg viewBox="0 0 24 24" style="width: 100%; height: 100%; fill: #64c8ff;"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zm0-10h-6V5h6v3zm-4.5 4c1.38 0 2.63-0.56 3.54-1.47L18 8.83V10c0 2.21-1.79 4-4 4H8c-2.21 0-4-1.79-4-4V6c0-0.55.45-1 1-1h1V5h-1c-1.1 0-2 .9-2 2v4c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-1.17l1.94 1.94C19.37 15.44 18.12 16 16.73 16h-4.23z"/></svg>',
        stats: {
            sellers: "500+",
            volume: "2.3M€"
        },
        technologies: ["Next.js", "PostgreSQL", "Stripe Connect"],
        link: "#",
        featured: false,
        date: "2023"
    },
    {
        id: "plateforme-elearning",
        title: "Plateforme E-Learning",
        description: "Plateforme de formation en ligne avec vidéos, quiz interactifs et certificats digitaux.",
        category: "Site Web + Branding",
        categories: ["web", "branding"],
        image: '<svg viewBox="0 0 24 24" style="width: 100%; height: 100%; fill: #64c8ff;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>',
        stats: {
            students: "10k+",
            revenue: "75k€/mois"
        },
        technologies: ["Moodle", "React", "AWS", "Analytics"],
        link: "#",
        featured: true,
        date: "2024"
    }
];

