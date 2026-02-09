# Justifications techniques des corrections apportées

## PARTIE 2 — Debugging Docker Compose

### Réseaux Docker
Docker Compose crée automatiquement un réseau bridge interne.  
Les services peuvent communiquer entre eux via leurs noms (`db`, `backend`, `frontend`) sans exposer inutilement de ports vers l’hôte.

### Ports
- Seuls les ports nécessaires au développement sont exposés :
  - Frontend : 5173
  - Backend : 3000
- PostgreSQL n’a pas besoin d’être exposé publiquement pour fonctionner avec le backend.

### Dépendances entre services
- `depends_on` a été combiné avec des **healthchecks**.
- Le backend ne démarre que lorsque PostgreSQL est réellement prêt à accepter des connexions.

## PARTIE 4 — Gestion des secrets

### Problème initial
Le mot de passe PostgreSQL était écrit en clair dans `docker-compose.yml`, ce qui est une mauvaise pratique de sécurité.

### Solution mise en place
- Utilisation de **Docker Secrets**
- Le mot de passe est stocké dans `secrets/db_password`
- PostgreSQL lit le secret via `POSTGRES_PASSWORD_FILE`
- Le backend n’expose jamais le mot de passe dans le code ou le dépôt Git

### Avantages
- Aucun secret en clair dans les fichiers versionnés
- Meilleure séparation configuration / code
- Prêt pour un environnement de production

## PARTIE 6 — Optimisation développeur

### Optimisation des builds Docker
- Utilisation de `npm ci` pour des installations reproductibles et rapides
- Séparation `COPY package*.json` / `COPY . .` pour tirer parti du cache Docker
- Multi-stage build pour réduire la taille de l’image finale

### Hot reload
- Montage du dossier `src` en volume
- Redémarrage instantané du backend lors des modifications de code

### Résultat
- Rebuilds plus rapides
- Expérience développeur améliorée
- Images Docker plus légères et plus sécurisées
