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
        image: "🌐",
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
        image: "🌐",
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
        image: "📱",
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
        image: "🏢",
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
        image: "🎨",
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
        image: "🛍️",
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
        image: "📚",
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

