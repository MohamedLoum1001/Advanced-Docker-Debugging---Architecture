# BONUS — Analyse Docker avancée

## 1. Pourquoi `COPY . .` est dangereux

- Copie potentiellement des fichiers sensibles (`.env`, secrets, clés)
- Peut inclure `node_modules` de la machine hôte
- Invalide le cache Docker à chaque modification
- Augmente inutilement la taille de l’image

Bonne pratique :
- Utiliser un `.dockerignore`
- Copier d’abord les fichiers nécessaires au build (`package*.json`)

## 2. Pourquoi `depends_on` ne suffit pas

- `depends_on` garantit uniquement l’ordre de démarrage des conteneurs
- Il ne vérifie pas que le service est prêt à être utilisé
- Une base de données peut être "démarrée" mais encore indisponible

Solution :
- Ajouter des **healthchecks**
- Utiliser `condition: service_healthy`

## 3. Pourquoi une image Node officielle peut être mauvaise par défaut

- Les images Node tournent en **root** par défaut
- Surface d’attaque plus large en cas de compromission
- Images souvent trop lourdes pour la production
- Mauvaises pratiques de sécurité si non configurées

Corrections apportées :
- Exécution avec un utilisateur non-root
- Utilisation d’images `alpine`
- Multi-stage build pour réduire la taille finale
