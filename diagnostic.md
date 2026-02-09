# Diagnostic de la stack Docker — TP Advanced Docker Debugging

## Contexte
Une stack Docker existante a été fournie avec une application web composée d’un frontend React, d’un backend Node.js et d’une base de données PostgreSQL.  
Dans son état initial, l’application ne fonctionnait pas correctement et présentait plusieurs problèmes de stabilité, de sécurité et de performance.

## Problèmes identifiés

### 1. Le frontend ne pouvait pas appeler l’API backend
- Le backend n’était pas toujours démarré lorsque le frontend tentait de l’appeler.
- L’API n’était pas protégée par un healthcheck, ce qui rendait son état impossible à vérifier.
- Les variables d’environnement reliant le frontend au backend étaient incorrectes ou absentes.
- L’absence de reverse proxy ou de configuration réseau claire compliquait la communication inter-services.

### 2. La base de données ne répondait pas immédiatement
- PostgreSQL mettait plusieurs secondes à s’initialiser lors du premier démarrage.
- Le backend démarrait avant que la base de données soit prête, provoquant des erreurs de connexion.
- Aucun mécanisme de vérification de disponibilité (healthcheck) n’était en place.

---

### 3. Problèmes de communication entre services
- `depends_on` était utilisé sans condition de santé, ce qui ne garantissait pas la disponibilité réelle des services.
- Les ports étaient exposés inutilement, augmentant les risques de conflit et de sécurité.
- Les credentials de la base de données étaient visibles en clair dans `docker-compose.yml`.

## Conclusion
L’architecture globale était correcte, mais la stack souffrait d’un manque de robustesse, de sécurité et de mécanismes de synchronisation entre services.  
Ces problèmes ont été corrigés en améliorant la configuration Docker Compose, les Dockerfiles, la gestion des secrets et les healthchecks.
