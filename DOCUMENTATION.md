# 📚 DOCUMENTATION TECHNIQUE - PORTFOLIO BACKEND

## 🎯 Objectif du projet
Ce backend fournit une API RESTful complète pour le portfolio, permettant de gérer tous les contenus de manière dynamique sans toucher au code HTML/CSS.

---

## 🛠️ Technologies utilisées

| Technologie | Version | Purpose |
|-------------|---------|---------|
| **Node.js** | ^18.x | Runtime JavaScript |
| **Express.js** | ^4.18.2 | Framework serveur web |
| **CORS** | ^2.8.5 | Cross-Origin Resource Sharing |
| **Body-parser** | ^1.20.2 | Parsing des requêtes JSON |

---

## 📁 Structure du projet

```
Portfolio of Bathez/
├── 📄 package.json              # Dépendances npm
├── 📄 server.js                 # Point d'entrée principal
├── 📄 DOCUMENTATION.md          # CE FICHIER
│
├── 📁 data/                     # DONNÉES (JSON dynamique)
│   ├── services.js              # Liste des services
│   ├── portfolio.js             # Projets portfolio
│   ├── caseStudies.js          # Études de cas
│   └── testimonials.js         # Avis clients
│
├── 📁 routes/                   # ROUTES API
│   └── contact.js               # Formulaire de contact
│
└── 📁 public/                   # FRONTEND STATIQUE
    └── index.html               # Page HTML du portfolio
```

---

## 🌐 Routes API disponibles

### 📌 Routes principales

| Méthode | Route | Description | Exemple réponse |
|---------|-------|-------------|-----------------|
| GET | `/api/home` | Données de la section accueil | Stats, features, titre |
| GET | `/api/services` | Liste de tous les services | 6 services |
| GET | `/api/services/:id` | Un service spécifique | Détails d'un service |
| GET | `/api/portfolio` | Tous les projets | 6 projets |
| GET | `/api/portfolio?category=web` | Projets filtrés | Projet e-commerce |
| GET | `/api/portfolio/:id` | Un projet spécifique | Détails d'un projet |
| GET | `/api/case-studies` | Toutes les études de cas | 6 case studies |
| GET | `/api/case-studies/:id` | Une étude de cas | Résultats détaillés |
| GET | `/api/testimonials` | Tous les témoignages | 6 avis clients |
| GET | `/api/testimonials/:id` | Un témoignage | Avis détaillé |
| GET | `/api/all` | **TOUTES les données** | Un seul appel pour tout |

### 📧 Route Contact

| Méthode | Route | Description |
|---------|-------|-------------|
| POST | `/api/contact` | Soumettre le formulaire |
| GET | `/api/contact` | Liste messages (admin) |
| GET | `/api/contact/:id` | Un message spécifique |
| PUT | `/api/contact/:id` | Marquer comme lu |
| DELETE | `/api/contact/:id` | Supprimer message |

---

## 📝 Exemples d'utilisation

### 1. Obtenir toutes les données (recommandé)
```javascript
// Un seul appel pour récupérer tout le contenu
fetch('/api/all')
  .then(res => res.json())
  .then(data => {
    console.log(data.data.services);    // Services
    console.log(data.data.portfolio);   // Projets
    console.log(data.data.caseStudies); // Études de cas
  });
```

### 2. Filtrer le portfolio par catégorie
```javascript
// Projets web uniquement
fetch('/api/portfolio?category=web')
  .then(res => res.json())
  .then(data => console.log(data.data));

// Projets mobile
fetch('/api/portfolio?category=mobile')
  .then(res => res.json())
  .then(data => console.log(data.data));
```

### 3. Soumettre le formulaire de contact
```javascript
const response = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+33 6 12 34 56 78',
    subject: 'Projet site e-commerce',
    message: 'Je souhaite créer un site e-commerce...',
    service: 'creation-sites-web'
  })
});

const result = await response.json();
console.log(result); // { success: true, messageId: "msg_1234567890" }
```

---

## 🚀 Comment démarrer le projet

### Prérequis
- Node.js installé (v18 ou supérieur)
- npm ou yarn

### Installation

```bash
# 1. Aller dans le dossier du projet
cd "Portfolio of Bathez"

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur
npm start
```

### Accès
- **Site web**: http://localhost:3000
- **API**: http://localhost:3000/api

---

## ⚙️ Configuration avancée

### Changer le port
Dans `server.js`, modifier la ligne:
```javascript
const PORT = process.env.PORT || 3000; // Modifier 3000 par votre port
```

### Configuration CORS (production)
Dans `server.js`, remplacer:
```javascript
app.use(cors({
    origin: '*' // ⚠️ Danger en production!
}));
```
Par:
```javascript
app.use(cors({
    origin: ['https://votre-site.com', 'https://www.votre-site.com']
}));
```

### Ajouter une base de données (optionnel)

Le système utilise actuellement un stockage en mémoire. Pour persister les données:

1. **Installer MongoDB** (ou utiliser MongoDB Atlas)
```bash
npm install mongoose
```

2. **Modifier `routes/contact.js`** pour utiliser MongoDB au lieu du tableau `messages`

---

## 📧 Configuration Email (IMPORTANT)

Le formulaire de contact fonctionne mais n'envoie PAS d'emails automatiquement. Pour recevoir les messages par email:

### Option 1: Nodemailer (recommendé)
```bash
npm install nodemailer
```

### Option 2: Services tiers
- **SendGrid**: https://sendgrid.com
- **Mailgun**: https://mailgun.com
- **AWS SES**: https://aws.amazon.com/ses/

Voir les commentaires dans `routes/contact.js` pour l'implémentation.

---

## 🔧 Comment modifier les données

### Modifier les services
Fichier: `data/services.js`
```javascript
module.exports = [
    {
        id: "mon-nouveau-service",  // ID unique (URL-friendly)
        icon: "🎯 // Emoji",                  ou icône
        title: "Mon Nouveau Service", // Titre affiché
        description: "Description...",
        features: ["Feature 1", "Feature 2"]
    },
    // Ajouter d'autres services...
];
```

### Modifier les projets portfolio
Fichier: `data/portfolio.js`
```javascript
{
    id: "mon-projet",           // ID unique
    title: "Titre du projet",
    description: "Description...",
    category: "Site Web",       // Catégorie principale
    categories: ["web", "branding"], // Tags (pour les filtres)
    image: "🌐",                // Emoji ou chemin d'image
    stats: {                    // Statistiques affichées
        conversion: "+100%",
        revenue: "10k€/mois"
    },
    technologies: ["React", "Node.js"],
    featured: true,              // Projet mis en avant
    date: "2024"
}
```

### Modifier les études de cas
Fichier: `data/caseStudies.js`

### Modifier les témoignages
Fichier: `data/testimonials.js`

---

## 🎨 Intégrer l'API avec le frontend (index.html)

### Exemple: Charger les services dynamiquement

```javascript
// Dans le fichier HTML, remplacer le contenu statique par:
async function loadServices() {
    const response = await fetch('/api/services');
    const data = await response.json();
    
    const servicesContainer = document.getElementById('services');
    servicesContainer.innerHTML = data.data.map(service => `
        <div class="service-item">
            <div class="service-icon">${service.icon}</div>
            <span>${service.title}</span>
        </div>
    `).join('');
}

// Appeler au chargement
loadServices();
```

### Exemple: Portfolio avec filtres dynamiques

```javascript
async function filterPortfolio(category) {
    const url = category === 'all' 
        ? '/api/portfolio' 
        : `/api/portfolio?category=${category}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    // Afficher les projets...
}
```

---

## 🔒 Sécurité - Checklist production

- [ ] **CORS**: Restreindre les origines autorisées
- [ ] **HTTPS**: Activer SSL/TLS
- [ ] **Rate Limiting**: Limiter les requêtes (express-rate-limit)
- [ ] **Validation**: Valider toutes les entrées utilisateur
- [ ] **Headers**: Ajouter helmet.js pour les headers sécurité
- [ ] **Logs**: Configurer un système de logs (Winston, Morgan)
- [ ] **Authentification**: Protéger les routes admin
- [ ] **Environment**: Utiliser des variables d'environnement (.env)

---

## 📊监控 (Monitoring) - Optionnel

Pour surveiller l'application en production:

```bash
# Installer PM2 pour gérer le processus
npm install -g pm2

# Démarrer avec PM2
pm2 start server.js --name "portfolio"

# Commandes utiles
pm2 status          # Voir le statut
pm2 logs            # Voir les logs
pm2 restart all     # Redémarrer
```

---

## ❓ FAQ

**Q: Le serveur ne démarre pas**
> Vérifier que Node.js est installé: `node --version`

**Q: Comment ajouter un nouveau projet?**
> Ajouter un objet dans `data/portfolio.js`

**Q: Comment recevoir les emails du formulaire?**
> Voir section "Configuration Email" ci-dessus

**Q: Comment changer le design?**
> Modifier `public/index.html` (section CSS)

**Q: Le portfolio ne s'affiche pas**
> Vérifier que le fichier est dans `public/index.html`

**Q: Comment mettre en ligne?**
> Voir section "Déploiement"

---

## 🚀 Déploiement (Production)

### Platforms recommandées:
1. **Vercel** - Gratuit, simple, intègre avec Git
2. **Render** - Gratuit, facile à utiliser
3. **Railway** - Performant, pricing clair
4. **Heroku** - Connu, gratuit (avec limites)

### Déploiement sur Vercel (exemple):
```bash
# 1. Installer Vercel CLI
npm i -g vercel

# 2. Déployer
vercel

# Ou connecter le repo GitHub directement sur vercel.com
```

### Configuration Vercel (vercel.json):
```json
{
    "builds": [
        {
            "src": "server.js",
            "use": "@vercel/node"
        }
    ],
    "routes": [
        {
            "src": "/(.*)",
            "dest": "server.js"
        }
    ]
}
```

---

## 📞 Support

Pour toute question:
- 📧 Email: [votre-email]
- 📝 Issues: [lien GitHub]

---

## 📝 Notes de développement

- **Langue**: Français (portfolio francophone)
- **Framework**: Express.js (minimaliste, flexible)
- **Data**: Stockage JSON (facile à maintenir sans DB)
- **CORS**: Configuré pour développement local
- **Port**: 3000 (modifiable via variable PORT)

---

**Créé par Bathez** | Dernière mise à jour: 2024

