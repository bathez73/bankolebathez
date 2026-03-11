/**
 * =====================================================
 * ROUTES - CONTACT
 * =====================================================
 * Gestion du formulaire de contact
 * Includes: Validation, logs, envoi email (placeholder)
 */

const express = require('express');
const router = express.Router();

// Stockage temporaire des messages (en production, utiliser une DB)
const messages = [];

/**
 * POST /api/contact
 * Soumettre un message depuis le formulaire de contact
 */
router.post('/', (req, res) => {
    const { name, email, phone, subject, message, service } = req.body;

    // Validation des champs requis
    const errors = [];
    
    if (!name || name.trim().length < 2) {
        errors.push('Le nom est requis (minimum 2 caractères)');
    }
    
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push('Une adresse email valide est requise');
    }
    
    if (!message || message.trim().length < 10) {
        errors.push('Le message doit contenir au moins 10 caractères');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Erreurs de validation',
            errors: errors
        });
    }

    // Créer le message
    const newMessage = {
        id: `msg_${Date.now()}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone ? phone.trim() : null,
        subject: subject || 'Demande de contact',
        message: message.trim(),
        service: service || 'general',
        createdAt: new Date().toISOString(),
        status: 'new'
    };

    // Stocker le message (en mémoire pour l'instant)
    messages.push(newMessage);

    // Log pour le développeur
    console.log(`
    ╔═══════════════════════════════════════════╗
    ║  📧 NOUVEAU MESSAGE REÇU                  ║
    ╠═══════════════════════════════════════════╣
    ║  Nom: ${newMessage.name}
    ║  Email: ${newMessage.email}
    ║  Sujet: ${newMessage.subject}
    ║  Service: ${newMessage.service}
    ║  Message: ${newMessage.message.substring(0, 50)}...
    ║  Date: ${newMessage.createdAt}
    ╚═══════════════════════════════════════════╝
    `);

    // =====================================================
    // INTÉGRATION EMAIL (À CONFIGURER)
    // =====================================================
    // Pour envoyer des emails réels, utilisez:
    // - Nodemailer (npm install nodemailer)
    // - SendGrid, Mailgun, AWS SES, etc.
    //
    // Exemple avec Nodemailer:
    /*
    const nodemailer = require('nodemailer');
    
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
    
    // Email de confirmation au client
    await transporter.sendMail({
        from: 'votre@email.com',
        to: email,
        subject: 'Confirmation - Message reçu',
        html: \`
            <h1>Merci ${name} !</h1>
            <p>Votre message a été bien reçu.</p>
            <p>Je vous répondrai dans les plus brefs délais.</p>
        \`
    });
    
    // Email de notification pour vous
    await transporter.sendMail({
        from: 'votre@email.com',
        to: 'votre@email.com',
        subject: \`Nouveau message de \${name}\`,
        html: \`<p>\${message}</p>\`
    });
    */

    // Réponse успешная
    res.status(201).json({
        success: true,
        message: 'Message envoyé avec succès ! Je vous répondrai rapidement.',
        messageId: newMessage.id,
        data: {
            name: newMessage.name,
            email: newMessage.email,
            subject: newMessage.subject,
            createdAt: newMessage.createdAt
        }
    });
});

/**
 * GET /api/contact
 * Liste des messages (pour admin) - PROTÉGER AVEC AUTH
 */
router.get('/', (req, res) => {
    // En production, ajouter middleware d'authentification
    // if (!req.user || !req.user.isAdmin) {
    //     return res.status(403).json({ success: false, message: 'Accès refusé' });
    // }
    
    res.json({
        success: true,
        count: messages.length,
        data: messages
    });
});

/**
 * GET /api/contact/:id
 * Obtenir un message spécifique
 */
router.get('/:id', (req, res) => {
    const message = messages.find(m => m.id === req.params.id);
    
    if (!message) {
        return res.status(404).json({
            success: false,
            message: 'Message non trouvé'
        });
    }
    
    res.json({
        success: true,
        data: message
    });
});

/**
 * PUT /api/contact/:id
 * Marquer un message comme lu/répondu
 */
router.put('/:id', (req, res) => {
    const messageIndex = messages.findIndex(m => m.id === req.params.id);
    
    if (messageIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Message non trouvé'
        });
    }
    
    const { status, notes } = req.body;
    
    messages[messageIndex] = {
        ...messages[messageIndex],
        status: status || messages[messageIndex].status,
        notes: notes || messages[messageIndex].notes,
        updatedAt: new Date().toISOString()
    };
    
    res.json({
        success: true,
        message: 'Message mis à jour',
        data: messages[messageIndex]
    });
});

/**
 * DELETE /api/contact/:id
 * Supprimer un message
 */
router.delete('/:id', (req, res) => {
    const messageIndex = messages.findIndex(m => m.id === req.params.id);
    
    if (messageIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Message non trouvé'
        });
    }
    
    const deletedMessage = messages.splice(messageIndex, 1)[0];
    
    res.json({
        success: true,
        message: 'Message supprimé',
        data: deletedMessage
    });
});

module.exports = router;

