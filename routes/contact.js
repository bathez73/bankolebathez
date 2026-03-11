/**
 * =====================================================
 * ROUTES - CONTACT
 * =====================================================
 * Gestion du formulaire de contact
 * Includes: Validation, logs, envoi email avec Nodemailer
 */

const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// Configuration du transporteur email
// NOTE: Remplacez les valeurs ci-dessous par vos propres identifiants
// ou utilisez des variables d'environnement
const emailConfig = {
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'bathezb@gmail.com',
        pass: process.env.EMAIL_PASS // Mot de passe d'application Gmail
    }
};

// Créer le transporteur nodemailer
const transporter = nodemailer.createTransport({
    service: emailConfig.service,
    auth: {
        user: emailConfig.auth.user,
        pass: emailConfig.auth.pass
    }
});

// Stockage temporaire des messages (en production, utiliser une DB)
const messages = [];

/**
 * POST /api/contact
 * Soumettre un message depuis le formulaire de contact
 */
router.post('/', async (req, res) => {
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
    // ENVOI EMAIL AVEC NODEMAILER
    // =====================================================
    try {
        // Email de notification pour vous (le propriétaire du portfolio)
        const ownerMailOptions = {
            from: emailConfig.auth.user,
            to: emailConfig.auth.user,
            subject: `📬 Nouveau message de ${name} - ${subject || 'Demande de contact'}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #64c8ff;">Nouveau message reçu!</h2>
                    
                    <div style="background: #f5f5f5; padding: 20px; border-radius: 10px; margin: 20px 0;">
                        <p><strong>👤 Nom:</strong> ${name}</p>
                        <p><strong>📧 Email:</strong> ${email}</p>
                        <p><strong>📱 Téléphone:</strong> ${phone || 'Non fourni'}</p>
                        <p><strong>🏷️ Service:</strong> ${service || 'General'}</p>
                        <p><strong>📝 Sujet:</strong> ${subject || 'Demande de contact'}</p>
                    </div>
                    
                    <div style="background: #fff; padding: 20px; border-radius: 10px; border: 1px solid #ddd;">
                        <h3 style="color: #333;">Message:</h3>
                        <p style="line-height: 1.6;">${message.replace(/\n/g, '<br>')}</p>
                    </div>
                    
                    <p style="color: #888; font-size: 12px; margin-top: 20px;">
                        Envoyé depuis votre portfolio - ${new Date().toLocaleString()}
                    </p>
                </div>
            `
        };

        // Email de confirmation au client
        const clientMailOptions = {
            from: emailConfig.auth.user,
            to: email,
            subject: '✅ Confirmation - Message reçu | NOVENE EMPIRE',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #a87fff;">Merci ${name}!</h2>
                    
                    <p>Votre message a été bien reçu. Je vous répondrai dans les plus brefs délais, généralement sous 24h.</p>
                    
                    <div style="background: #f5f5f5; padding: 20px; border-radius: 10px; margin: 20px 0;">
                        <h3 style="color: #333;">Récapitulatif:</h3>
                        <p><strong>Sujet:</strong> ${subject || 'Demande de contact'}</p>
                        <p><strong>Service:</strong> ${service || 'General'}</p>
                    </div>
                    
                    <p>Cordialement,<br><strong>Bathez Bankole</strong><br>NOVENE EMPIRE</p>
                    
                    <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
                    <p style="color: #888; font-size: 12px;">
                        Cet email a été envoyé automatiquement depuis votre formulaire de contact.
                    </p>
                </div>
            `
        };

        // Envoyer les deux emails en parallèle
        await Promise.all([
            transporter.sendMail(ownerMailOptions),
            transporter.sendMail(clientMailOptions)
        ]);

        console.log('✅ Emails envoyés avec succès!');

    } catch (emailError) {
        console.error('❌ Erreur lors de l\'envoi de l\'email:', emailError);
        // On continue quand même - le message est stocké
    }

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

