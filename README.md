RépartiPol

Application SPA de gestion opérationnelle des services de police

---

📋 Description

RépartiPol est une application web (Single Page Application) conçue pour optimiser la gestion des ressources humaines et des services opérationnels au sein des commissariats. Elle permet de planifier les désignations du personnel sur les positions opérationnelles (carrefours, postes, patrouilles, guérites), de gérer les repos, les permissions, les missions de service d'ordre, et de suivre l'historique des affectations.

L'application est pensée pour une utilisation mobile-first et peut fonctionner hors ligne grâce à une architecture PWA (Progressive Web App) et un stockage local (localStorage).

---

✨ Fonctionnalités principales

👤 Gestion des utilisateurs

· Authentification sécurisée avec 3 niveaux de droits :
  · Super Admin : accès total (gestion des utilisateurs, paramètres, logs, etc.)
  · Admin : gestion complète des données opérationnelles (commissariats, positions, personnel)
  · Utilisateur : réalisation des désignations, gestion des statuts, repos, service d'ordre
· Association d'un utilisateur à un commissariat (périmètre restreint)

🏢 Gestion des commissariats

· Création, modification, suppression d'unités
· Attribution d'un commissaire et d'un commissaire adjoint

👮 Gestion du personnel (éléments)

· Ajout, modification, désactivation d'agents
· Suivi des statuts : Disponible, Congé, Malade, Permissionnaire, Déposer, Service d'ordre, AD (Mise à disposition), PP (Poste de punition), Désactivé
· Gestion des permissions (24h ou plus) avec sélection de dates
· Suivi des éléments en PP (Poste de punition) avec affectation automatique sur leur poste de punition

📍 Gestion des positions

· Création de points de présence (Carrefour, Poste, Patrouille, Guérite, Service d'ordre)
· Chaque position est rattachée à un commissariat
· Possibilité d'ajouter jusqu'à 15 agents par position

📅 Planification des désignations

· Affectation des éléments aux positions du jour ou du lendemain
· Règles métier intégrées :
  · Blocage : 3 jours consécutifs sur le même poste (sauf si statut PP)
  · Alerte : 5 jours sans affectation sur un poste
· Interface intuitive avec sélecteurs dynamiques

🛌 Gestion des repos

· Envoi d'éléments en repos pour la journée
· Liste des éléments en repos affichée en temps réel

🛡️ Service d'ordre

· Sélection d'éléments déjà désignés pour une mission de maintien d'ordre
· Saisie du lieu de la mission
· Les éléments restent affectés à leur position initiale

📊 Historique et suivi

· Consultations des désignations, services d'ordre et permissions par agent
· Affichage des éléments en PP avec mention (PP)

📄 Exportation

· PDF : Désignations et listes du personnel (avec périodes : journalière, hebdomadaire, mensuelle, trimestrielle, annuelle)
· Texte (WhatsApp) : Export formaté avec mise en gras (*Position*) pour un partage facile via WhatsApp

🔔 Notifications

· Alertes sur les positions non couvertes et les agents en alerte (5 jours sans affectation)
· Drawer de notifications (accessible via la cloche)

---

🛠️ Technologies utilisées

· HTML5 / CSS3 : Structure et styles
· JavaScript (ES6) : Logique métier et interactivité
· Tailwind CSS : Framework CSS utilitaire (via CDN)
· Lucide Icons : Icônes vectorielles
· SweetAlert2 : Modales améliorées
· html2pdf.js : Génération de fichiers PDF
· Service Worker : Support PWA et cache hors ligne
· localStorage : Persistance des données (sans serveur)