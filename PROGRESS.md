# EduPlatform Admin - Intégration API Laravel

> **Projet:** back-eduplatform-app  
> **API Backend:** api-eduplatform-app (Laravel)  
> **Date:** 28 Avril 2026  
> **Deadline:** Aujourd'hui 12h

---

## ✅ CE QUI A ÉTÉ FAIT

### 1. Connexion de la Liste des Formations

**Fichiers créés:**
- `src/lib/api/client.js` - Client HTTP avec gestion du token Bearer
- `src/lib/api/formations.js` - CRUD formations (getFormations, createFormation, etc.)
- `src/hooks/useFormations.js` - Hook React pour lister/supprimer/publier

**Fichiers modifiés:**
- `src/app/admin/formations/page.jsx` - Connecté à l'API, chargement, erreurs
- `src/components/formations/FormationTable.jsx` - Adapté aux champs API Laravel
- `src/components/formations/FormationStatsRow.jsx` - Stats dynamiques

**Endpoints API utilisés:**
```
GET    /api/admin/formations
DELETE /api/admin/formations/{id}
PATCH  /api/admin/formations/{id}/publish
PATCH  /api/admin/formations/{id}/unpublish
```

---

### 2. Connexion Création et Édition de Formation

**Fichiers créés:**
- `src/hooks/useFormation.js` - Hook pour charger/créer/modifier une formation

**Fichiers modifiés:**
- `src/app/admin/formations/nouvelle/page.jsx` - Création connectée avec loading/error
- `src/app/admin/formations/[id]/edit/page.jsx` - Édition connectée avec chargement des données

**Endpoints API:**
```
GET    /api/formations/{id}
POST   /api/admin/formations
PUT    /api/admin/formations/{id}
```

---

### 3. Authentification Admin (Correction CORS + Login)

**Problème résolu:**
- Erreur CORS: `supports_credentials` passé à `true` dans `config/cors.php`
- Erreur 401 sur /login: les routes publiques n'envoient plus de token

**Fichiers créés:**
- `src/hooks/useAuth.js` - Hook auth avec login/logout/contexte
- `src/app/login/page.jsx` - Page de connexion
- `src/components/layout/AuthGuard.jsx` - Protection des routes admin
- `src/lib/api/modules.js` - API pour modules et leçons (prêt)
- `src/hooks/useCurriculum.js` - Hook pour gérer le curriculum (prêt)

**Fichiers modifiés:**
- `src/app/layout.jsx` - AuthProvider ajouté
- `src/app/admin/layout.jsx` - AuthGuard pour protection
- `src/components/layout/AdminTopbar.jsx` - Connecté à l'utilisateur + bouton logout
- `src/lib/api/client.js` - Routes publiques exclues du token

**Endpoints API auth:**
```
POST   /api/login
GET    /api/me
```

**Compte de test :** créez un compte local via le mécanisme de seed prévu par le backend. Ne publiez jamais d'identifiants ni de mots de passe dans ce dépôt.

---

## 🔄 CE QUI RESTE À FAIRE (Avant 12h)

### ÉTAPE 1: Finaliser CurriculumBuilder (Modules/Leçons)
**Priorité: HAUTE**

Actuellement: Le hook `useCurriculum` est créé mais le composant `CurriculumBuilder` a besoin d'être testé et ajusté.

**Actions:**
1. Vérifier que `ModuleRow` et `LeconRow` gèrent bien les props `onToggle`, `onDelete`, etc.
2. Tester l'ajout de modules sur une formation existante
3. Tester l'ajout de leçons dans un module
4. Gérer le cas "formation non créée" (modules en mémoire locale)

**Endpoints API à utiliser:**
```
GET    /api/admin/formations/{id}/modules
POST   /api/admin/formations/{id}/modules
PUT    /api/admin/modules/{id}
DELETE /api/admin/modules/{id}
GET    /api/admin/modules/{id}/lecons
POST   /api/admin/modules/{id}/lecons
PUT    /api/admin/lecons/{id}
DELETE /api/admin/lecons/{id}
```

---

### ÉTAPE 2: Connecter le Tableau de Bord (Stats Réelles)
**Priorité: MOYENNE**

**Fichier:** `src/app/admin/page.jsx`

**Actions:**
1. Créer `src/hooks/useDashboard.js` pour fetcher les stats
2. Remplacer les mockData par les vraies données API
3. Ajouter un endpoint API Laravel si nécessaire: `GET /api/admin/dashboard/stats`

**Stats à afficher:**
- Nombre total de formations
- Nombre d'inscriptions
- Nombre d'utilisateurs
- Cours récents

---

### ÉTAPE 3: Gestion des Utilisateurs
**Priorité: MOYENNE**

**Actions:**
1. Créer `src/lib/api/users.js` avec CRUD utilisateurs
2. Créer `src/hooks/useUsers.js`
3. Connecter la page liste utilisateurs (si elle existe)
4. Créer/éditer utilisateur avec rôle (admin, formateur, apprenant)

**Endpoints API:**
```
GET    /api/admin/users
POST   /api/admin/users
PUT    /api/admin/users/{id}
DELETE /api/admin/users/{id}
```

---

### ÉTAPE 4: Gestion des Quiz (Admin)
**Priorité: BASSE** (si temps restant)

**Actions:**
1. Créer interface pour créer un quiz
2. Ajouter/modifier/supprimer questions et réponses
3. Connecter à l'API quiz admin

**Endpoints API:**
```
GET    /api/admin/quizzes
POST   /api/admin/quizzes
PUT    /api/admin/quizzes/{id}
DELETE /api/admin/quizzes/{id}
```

---

## 🚨 POINTS DE BLOCAGE POTENTIELS

### 1. Rôles Utilisateur
**Problème:** Le backend vérifie `role:super_admin|admin` sur les routes admin.
**Solution:** L'utilisateur `admin@eduplatform.com` a le rôle `super_admin` via le seeder.

### 2. CORS
**Problème:** Si le frontend ne peut pas contacter l'API.
**Solutions:**
- Vérifier que `config/cors.php` a `supports_credentials => true`
- Redémarrer le serveur Laravel: `php artisan serve`
- Vider le cache: `php artisan config:clear`

### 3. Token Expiré
**Problème:** 401 sur les requêtes authentifiées.
**Solution:** Déconnexion/reconnexion via `/login`

---

## 📝 COMMANDES UTILES

### Démarrer les serveurs:
```bash
# Terminal 1 - Backend API
cd c:/projet-formation/api-eduplatform-app
php artisan serve

# Terminal 2 - Frontend Admin
cd c:/projet-formation/back-eduplatform-app
npm run dev

# Terminal 3 - Frontend Apprenant (si besoin)
cd c:/projet-formation/front-eduplatform-app
npm run dev
```

### Reset de la base (si nécessaire):
```bash
cd c:/projet-formation/api-eduplatform-app
php artisan migrate:fresh --seed
```

---

## 🎯 PROCHAINES ACTIONS IMMÉDIATES

1. **Tester le login:** Aller sur `http://localhost:3001/login`
2. **Créer une formation:** `/admin/formations/nouvelle`
3. **Ajouter des modules:** Ouvrir le CurriculumBuilder
4. **Publier la formation:** Bouton "Publier"
5. **Vérifier sur le frontend apprenant:** `http://localhost:3000/formations`

---

## 📂 STRUCTURE DES FICHIERS CRÉÉS/MODIFIÉS

```
back-eduplatform-app/
├── src/
│   ├── lib/api/
│   │   ├── client.js          ✅ Créé
│   │   ├── formations.js      ✅ Créé
│   │   ├── modules.js         ✅ Créé
│   │   └── index.js           ✅ Modifié
│   ├── hooks/
│   │   ├── useFormations.js   ✅ Créé
│   │   ├── useFormation.js    ✅ Créé
│   │   ├── useCurriculum.js   ✅ Créé
│   │   ├── useAuth.js         ✅ Créé
│   │   └── index.js           ✅ Modifié
│   ├── components/layout/
│   │   ├── AuthGuard.jsx      ✅ Créé
│   │   └── AdminTopbar.jsx    ✅ Modifié
│   ├── components/formations/
│   │   ├── FormationTable.jsx ✅ Modifié
│   │   ├── FormationStatsRow.jsx ✅ Modifié
│   │   ├── CurriculumBuilder.jsx ✅ Modifié
│   │   └── ModuleRow.jsx      ✅ Modifié
│   └── app/
│       ├── layout.jsx         ✅ Modifié (AuthProvider)
│       ├── login/page.jsx     ✅ Créé
│       └── admin/
│           ├── layout.jsx     ✅ Modifié (AuthGuard)
│           ├── page.jsx       📋 À connecter (stats)
│           └── formations/
│               ├── page.jsx   ✅ Connecté
│               ├── nouvelle/page.jsx ✅ Connecté
│               └── [id]/edit/page.jsx ✅ Connecté

api-eduplatform-app/
└── config/cors.php            ✅ Modifié (supports_credentials)
```

---

## ⚡ RÉSUMÉ EXECUTIF

**Fait:** Authentification + CRUD Formations complet + API modules/leçons prête
**En cours:** CurriculumBuilder (modules/leçons)
**À faire:** Stats dashboard + Users + Quiz (si temps)

**Objectif 12h:** Avoir une démo fonctionnelle de création de formation avec modules/leçons.
