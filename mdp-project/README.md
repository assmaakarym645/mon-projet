# 🖥️ Gestion des Mots de Passe & Guides Utilisateurs
## Frontend React — Province de Safi (SSICTD)

---

## 📁 Structure du projet

```
src/
├── context/
│   └── AuthContext.jsx        ← Gestion login/logout (état global)
├── services/
│   ├── api.js                 ← Axios + tous les appels API Laravel
│   └── exportUtils.js         ← Export PDF et CSV
├── components/
│   ├── Navbar.jsx             ← Barre de navigation
│   ├── ConfirmModal.jsx       ← Modals confirmation / erreur / succès
│   ├── DataTable.jsx          ← Tableau réutilisable (search, filtre, export)
│   ├── FormModal.jsx          ← Formulaire ajout / modification
│   ├── GuidesModal.jsx        ← Gestion PDF guides
│   └── ProtectedRoute.jsx     ← Protection des routes (auth guard)
├── pages/
│   ├── Accueil.jsx            ← Page d'accueil publique
│   ├── Login.jsx              ← Page de connexion
│   ├── Home.jsx               ← Dashboard 3 modules
│   ├── SysInfo.jsx            ← Systèmes d'Information (CRUD + guides)
│   ├── Serveurs.jsx           ← Serveurs (CRUD + guides)
│   └── SysReseaux.jsx         ← Switches + AAL + Architecture (tabs)
├── App.jsx                    ← Router principal
└── index.js                   ← Point d'entrée
```

---

## 🚀 Installation et lancement

### 1. Installer les dépendances
```bash
npm install
```

### 2. Configurer l'URL de l'API
Créer un fichier `.env` à la racine :
```env
REACT_APP_API_URL=http://localhost:8000/api
```

### 3. Lancer l'application
```bash
npm start
```
L'application sera disponible sur : **http://localhost:3000**

---

## 🔐 Compte administrateur (démo)
- **Login :** `admin`
- **Mot de passe :** `admin123`

> ⚠️ En production, remplacez ces credentials via le seeder Laravel.

---

## 🔗 Connexion avec Laravel Backend

L'authentification utilise **Laravel Sanctum** (token Bearer).

Chaque requête API envoie automatiquement le header :
```
Authorization: Bearer {token}
```

Le token est stocké dans `localStorage` après connexion.

---

## 📦 Dépendances principales

| Package | Version | Usage |
|---------|---------|-------|
| react | ^18.2.0 | Framework UI |
| react-router-dom | ^6.22.0 | Navigation |
| axios | ^1.6.7 | Appels HTTP |
| jspdf | ^2.5.1 | Export PDF |
| jspdf-autotable | ^3.8.2 | Tableaux PDF |
| papaparse | ^5.4.1 | Export CSV |

---

## 🌐 Routes de l'application

| Route | Page | Accès |
|-------|------|-------|
| `/` | Page d'accueil | Public |
| `/login` | Connexion | Public |
| `/home` | Tableau de bord | Admin |
| `/systemes-information` | SI — CRUD | Admin |
| `/serveurs` | Serveurs — CRUD | Admin |
| `/systemes-reseaux` | Réseaux — Tabs | Admin |
