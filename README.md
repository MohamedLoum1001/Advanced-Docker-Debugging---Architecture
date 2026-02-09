# Advanced Docker Debugging & Architecture — TP Master 2

Ce projet a été réalisé dans le cadre d’un **TP d’évaluation en Master 2 Développement Web**.  
Il consiste à analyser, corriger et améliorer une stack Docker volontairement instable afin d’obtenir une application **fonctionnelle, sécurisée et robuste**.

## Objectifs
- Identifier les problèmes de communication entre services
- Corriger la configuration Docker Compose
- Optimiser les Dockerfiles (multi-stage build, cache, non-root)
- Sécuriser les credentials via Docker Secrets
- Ajouter des healthchecks et améliorer la résilience
- Optimiser l’expérience développeur (hot reload, rebuild rapide)

## Architecture
Browser -> Nginx -> Frontend -> Backend API -> PostgreSQL

## Stack technique
- Frontend : React (Vite)
- Backend : Node.js / Express
- Base de données : PostgreSQL
- Reverse proxy : Nginx
- Orchestration : Docker Compose

## Lancer le projet
```bash
docker compose up --build
