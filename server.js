/**
 * =====================================================
 * PORTFOLIO BACKEND - SERVER PRINCIPAL
 * =====================================================
 * Framework: Express.js
 * Purpose: Servir les données dynamiques du portfolio
 * Routes: API RESTful pour tous les composants
 */

const express = require('express');
const fs = require('fs');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const personData = require('./data/person');



function generatePersonSchema(person) {
    return {
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": person.website + "/#person",

        name: person.publicName,

        alternateName: person.alternateNames,

        givenName: "Bathez",

        familyName: "Bankole",

        description: person.description,

        nationality: person.nationality,

        url: person.website,

        jobTitle: person.jobTitle,

        worksFor: {
            "@type": "Organization",
            name: person.company.name
        },

        sameAs: [
            person.social.github,
            person.social.linkedin,
            person.social.instagram
        ]
    };
}

// Import des données dynamiques (séparées pour maintenancefacile)
const portfolioData = require('./data/portfolio');
const caseStudiesData = require('./data/caseStudies');
const testimonialsData = require('./data/testimonials');
const servicesData = require('./data/services');
const resumeData = require('./data/resume');
const contactRoutes = require('./routes/contact');
const blogData = require('./data/blog');

const app = express();
const PORT = process.env.PORT || 3000;

// =====================================================
// MIDDLEWARE
// =====================================================

// CORS - Autoriser les requêtes cross-origin
app.use(cors({
    origin: '*', // En production, remplacer par votre domaine
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));

// Parser les bodies JSON
// Count only fixed event names. No form data or visitor identifiers.
app.post('/api/activite/:site/:event', async (req,res)=>{
    const {site,event}=req.params;
    const origin={agence:'https://novenetech.pages.dev',portfolio:'https://bankolebathez.vercel.app'};
    if(!Object.hasOwn(origin,site)||req.get('Origin')!==origin[site]||
       !['page','whatsapp','demo','assistant','email','brief','devis'].includes(event))return res.sendStatus(400);
    console.info('Novenetech.activite',site,event);
    try {
      const result=await fetch('https://sqdfjhuetvfdowxuqqjd.supabase.co/rest/v1/rpc/nova_compter_v1',{method:'POST',headers:{apikey:'sb_publishable_F_i91JbR7cMtu6hn8mncbg_qTa2Wysp','Content-Type':'application/json'},body:JSON.stringify({p_site:site,p_action:event}),signal:AbortSignal.timeout(3500)});
      if(!result.ok){console.warn('nova.compteur',result.status);return res.status(503).end()}
      console.info('nova.compteur.ok',site,event);
      res.status(204).end()
    } catch {res.status(503).end()}

});
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Servir les fichiers statiques (le portfolio HTML)
app.use(express.static(path.join(__dirname, 'public'), { index: false }));

// =====================================================
// ROUTES API - DONNÉES DYNAMIQUES
// =====================================================

// --- ROUTE: Accueil / Home ---
app.get('/api/home', (req, res) => {
    res.json({
        success: true,
        data: {
            title: "J'aide les entreprises à augmenter leurs revenus grâce à une identité numérique impactante",
            subtitle: "Créez une présence digitale puissante qui attire, engage et convertit vos clients. Une identité numérique forte est la clé de la croissance.",
            cta: {
                primary: "Commencer maintenant",
                secondary: "Voir mon portfolio"
            },
            stats: [
                { number: "100+", label: "Entreprises aidées" },
                { number: "250%", label: "Croissance moyenne" },
                { number: "98%", label: "Clients satisfaits" }
            ],
            features: [
                { icon: '<svg viewBox="0 0 24 24" style="width:48px;height:48px;fill:#64c8ff;"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"/></svg>', title: "Innovation", description: "Stratégies créatives et modernes pour faire briller votre marque" },
                { icon: '<svg viewBox="0 0 24 24" style="width:48px;height:48px;fill:#64c8ff;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>', title: "Résultats Mesurables", description: "Augmentation de la visibilité et des revenus garantie" },
                { icon: '<svg viewBox="0 0 24 24" style="width:48px;height:48px;fill:#64c8ff;"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>', title: "Partenariat", description: "Collaboration étroite pour atteindre vos objectifs" }
            ]
        }
    });
});

// --- ROUTE: Services ---
app.get('/api/services', (req, res) => {
    res.json({
        success: true,
        count: servicesData.length,
        data: servicesData
    });
});

// --- ROUTE: Un seul service (dynamique) ---
app.get('/api/services/:id', (req, res) => {
    const service = servicesData.find(s => s.id === req.params.id);
    if (!service) {
        return res.status(404).json({ success: false, message: 'Service non trouvé' });
    }
    res.json({ success: true, data: service });
});

// --- ROUTE: Portfolio/Projets ---
app.get('/api/portfolio', (req, res) => {
    const { category } = req.query;
    
    let projects = portfolioData;
    
    // Filtrer par catégorie si spécifié
    if (category && category !== 'all') {
        projects = projects.filter(p => 
            p.categories.includes(category)
        );
    }
    
    res.json({
        success: true,
        count: projects.length,
        categories: ['all', 'web', 'mobile', 'branding', 'ecommerce'],
        data: projects
    });
});

// --- ROUTE: Un seul projet (dynamique) ---
app.get('/api/portfolio/:id', (req, res) => {
    const project = portfolioData.find(p => p.id === req.params.id);
    if (!project) {
        return res.status(404).json({ success: false, message: 'Projet non trouvé' });
    }
    res.json({ success: true, data: project });
});

// --- ROUTE: Études de cas ---
app.get('/api/case-studies', (req, res) => {
    res.json({
        success: true,
        count: caseStudiesData.length,
        data: caseStudiesData
    });
});

// --- ROUTE: Une seule étude de cas ---
app.get('/api/case-studies/:id', (req, res) => {
    const study = caseStudiesData.find(s => s.id === req.params.id);
    if (!study) {
        return res.status(404).json({ success: false, message: 'Étude de cas non trouvée' });
    }
    res.json({ success: true, data: study });
});

// --- ROUTE: Témoignages ---
app.get('/api/testimonials', (req, res) => {
    res.json({
        success: true,
        count: testimonialsData.length,
        data: testimonialsData
    });
});

// --- ROUTE: Un seul témoignage ---
app.get('/api/testimonials/:id', (req, res) => {
    const testimonial = testimonialsData.find(t => t.id === req.params.id);
    if (!testimonial) {
        return res.status(404).json({ success: false, message: 'Témoignage non trouvé' });
    }
    res.json({ success: true, data: testimonial });
});

// --- ROUTE: Resume / CV (Complet) ---
app.get('/api/resume', (req, res) => {
    res.json({
        success: true,
        data: resumeData
    });
});

// --- ROUTE: Profil Resume ---
app.get('/api/resume/profile', (req, res) => {
    res.json({
        success: true,
        data: resumeData.profile
    });
});

// --- ROUTE: Expérience professionnelle ---
app.get('/api/resume/experience', (req, res) => {
    res.json({
        success: true,
        count: resumeData.experience.length,
        data: resumeData.experience
    });
});

// --- ROUTE: Compétences ---
app.get('/api/resume/skills', (req, res) => {
    res.json({
        success: true,
        data: resumeData.skills
    });
});

// --- ROUTE: Formation ---
app.get('/api/resume/education', (req, res) => {
    res.json({
        success: true,
        count: resumeData.education.length,
        data: resumeData.education
    });
});

// --- ROUTE: Langues ---
app.get('/api/resume/languages', (req, res) => {
    res.json({
        success: true,
        count: resumeData.languages.length,
        data: resumeData.languages
    });
});

// --- ROUTE: Certifications ---
app.get('/api/resume/certifications', (req, res) => {
    res.json({
        success: true,
        count: resumeData.certifications.length,
        data: resumeData.certifications
    });
});

// --- ROUTE: Blog liste ---
app.get('/api/blog', (req, res) => {
    const list = blogData.map(({ contentHtml, ...rest }) => rest);
    res.json({ success: true, count: list.length, data: list });
});

// --- ROUTE: Un seul article ---
app.get('/api/blog/:slug', (req, res) => {
    const article = blogData.find(a => a.slug === req.params.slug);
    if (!article) return res.status(404).json({ success: false, message: 'Article non trouvé' });
    res.json({ success: true, data: article });
});

// --- ROUTE: Formulaire de contact ---
app.use('/api/contact', contactRoutes);

// --- ROUTE: Toutes les données du portfolio (pour une seule requête) ---
app.get('/api/all', (req, res) => {
    res.json({
        success: true,
        data: {
            home: {
                title: "J'aide les entreprises à augmenter leurs revenus grâce à une identité numérique impactante",
                subtitle: "Créez une présence digitale puissante qui attire, engage et convertit vos clients.",
                stats: [
                    { number: "100+", label: "Entreprises aidées" },
                    { number: "250%", label: "Croissance moyenne" },
                    { number: "98%", label: "Clients satisfaits" }
                ],
                features: [
                    { icon: '<svg viewBox="0 0 24 24" style="width:48px;height:48px;fill:#64c8ff;"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"/></svg>', title: "Innovation", description: "Stratégies créatives et modernes" },
                    { icon: '<svg viewBox="0 0 24 24" style="width:48px;height:48px;fill:#64c8ff;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>', title: "Résultats Mesurables", description: "Augmentation garantie" },
                    { icon: '<svg viewBox="0 0 24 24" style="width:48px;height:48px;fill:#64c8ff;"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>', title: "Partenariat", description: "Collaboration étroite" }
                ]
            },
            services: servicesData,
            portfolio: portfolioData,
            caseStudies: caseStudiesData,
            testimonials: testimonialsData
        }
    });
});

// =====================================================
// ROUTES STATIQUES - SERVIR LE FRONTEND
// =====================================================

// Portail d'entrée (Nouvelle page d'accueil)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Page portfolio (accessible après le portail)
app.get('/home', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Page de contact dédiée
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Page de service dédiée
app.get('/service', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'service.html'));
});

// Page de projet dédiée
app.get('/project', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'project.html'));
});

// Page blog (liste des articles)
app.get('/blog', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'blog.html'));
});

// Page article individuel (SEO dynamique)
app.get('/blog/:slug', (req, res) => {
    const article = blogData.find(a => a.slug === req.params.slug);
    if (!article) return res.status(404).send('Article non trouvé');

    const templatePath = path.join(__dirname, 'public', 'article-template.html');
    fs.readFile(templatePath, 'utf8', (err, html) => {
        if (err) return res.status(500).send('Erreur serveur');
        const url = `https://bankolebathez.vercel.app/blog/${article.slug}`;
        const rendered = html
            .split('{{TITLE}}').join(article.title)
            .split('{{DESCRIPTION}}').join(article.metaDescription)
            .split('{{URL}}').join(url)
            .split('{{DATE}}').join(article.date)
            .split('{{CONTENT}}').join(article.contentHtml)
            .split('{{TAGS}}').join(article.tags.join(', '));
        res.send(rendered);
    });
});

// Page de resume/CV dédiée
app.get('/resume', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'resume.html'));
});


app.get('/api/person', (req, res) => {

    res.json({

        success: true,

        data: personData

    });

});


app.get('/api/schema/person', (req, res) => {

    res.json(generatePersonSchema(personData));

});
// =====================================================
// GESTION DES ERREURS
// =====================================================

// 404 - Route non trouvée
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route non trouvée',
        availableRoutes: [
            'GET /api/home',
            'GET /api/services',
            'GET /api/services/:id',
            'GET /api/portfolio',
            'GET /api/portfolio/:id',
            'GET /api/case-studies',
            'GET /api/case-studies/:id',
            'GET /api/testimonials',
            'GET /api/testimonials/:id',
            'GET /api/all',
            'POST /api/contact'
        ]
    });
});

// Erreur serveur 500
app.use((err, req, res, next) => {
    console.error('Erreur serveur:', err);
    res.status(500).json({
        success: false,
        message: 'Erreur interne du serveur',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});



// =====================================================
// DÉMARRAGE DU SERVEUR
// =====================================================

app.listen(PORT, () => {
    console.log(`
    ╔═══════════════════════════════════════════════════════════╗
    ║                                                           ║
    ║   🎉 SERVEUR PORTFOLIO DÉMARRÉ                           ║
    ║                                                           ║
    ║   📍 URL Locale:     http://localhost:${PORT}               ║
    ║   📍 API Base:       http://localhost:${PORT}/api            ║
    ║                                                           ║
    ║   Routes disponibles:                                      ║
    ║   • GET  /api/home           - Données accueil            ║
    ║   • GET  /api/services      - Liste des services         ║
    ║   • GET  /api/portfolio     - Projets portfolio          ║
    ║   • GET  /api/case-studies  - Études de cas               ║
    ║   • GET  /api/testimonials  - Témoignages                 ║
    ║   • GET  /api/all           - Toutes les données         ║
    ║   • POST /api/contact       - Formulaire contact         ║
    ║                                                           ║
    ╚═══════════════════════════════════════════════════════════╝
    `);
});

module.exports = app;


