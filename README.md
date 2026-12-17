# TodoMVC

Ce projet consiste à mettre en place une pipeline CI/CD avec GitHub Actions afin d’automatiser la construction, les tests et le déploiement d’une application Docker sur GHCR. 
La pipeline se déclenche à chaque push sur `main` et à la création d’un tag Git.
Pour cela, je me suis appuyée sur une application de gestion de tâches développée avec Cypress.

## Prérequis

- Node.js 20 ou une version ultérieure
- npm

## Lancer l’application

Compilez l’application, puis démarrez le serveur local :

```bash
npm run build
npm run serve
```

Ouvrez ensuite [http://localhost:8888](http://localhost:8888).

Pour démarrer l’application avec l’interface Cypress :

```bash
npm run dev
```