export const toolboxData = {
  nodes: [
    // Nœud central
    { id: 'stack', label: 'Stack', group: 'central', color: '#1e3a8a' },

    // Catégories
    { id: 'frontend', label: 'Frontend', group: 'category', color: '#2563eb' },
    { id: 'backend', label: 'Backend', group: 'category', color: '#2563eb' },
    { id: 'mobile', label: 'Mobile', group: 'category', color: '#2563eb' },
    { id: 'db', label: 'Bases de données', group: 'category', color: '#2563eb' },
    { id: 'tools', label: 'Outils', group: 'category', color: '#2563eb' },

    // Technologies — logos blancs pour contraste sur fond bleu
    { id: 'react', label: 'React', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/react/ffffff' },
    { id: 'tailwind', label: 'Tailwind', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/tailwindcss/ffffff' },
    { id: 'bootstrap', label: 'Bootstrap', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/bootstrap/ffffff' },
    { id: 'laravel', label: 'Laravel', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/laravel/ffffff' },
    { id: 'php', label: 'PHP', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/php/ffffff' },
    { id: 'flutter', label: 'Flutter', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/flutter/ffffff' },
    { id: 'dart', label: 'Dart', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/dart/ffffff' },
    { id: 'postgres', label: 'PostgreSQL', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/postgresql/ffffff' },
    { id: 'mysql', label: 'MySQL', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/mysql/ffffff' },
    { id: 'git', label: 'Git', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/git/ffffff' },
    { id: 'github', label: 'GitHub', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/github/ffffff' },
    { id: 'docker', label: 'Docker', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/docker/ffffff' },
    { id: 'vite', label: 'Vite', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/vite/ffffff' },
    { id: 'postman', label: 'Postman', group: 'tech', color: '#60a5fa', img: 'https://cdn.simpleicons.org/postman/ffffff' },
    { id: 'java', label: 'Java', group: 'tech', color: '#60a5fa' },
  ],
  links: [
    // Stack → Catégories
    { source: 'stack', target: 'frontend' },
    { source: 'stack', target: 'backend' },
    { source: 'stack', target: 'mobile' },
    { source: 'stack', target: 'db' },
    { source: 'stack', target: 'tools' },

    // Catégories → Technologies
    { source: 'frontend', target: 'react' },
    { source: 'frontend', target: 'tailwind' },
    { source: 'frontend', target: 'bootstrap' },
    { source: 'backend', target: 'laravel' },
    { source: 'backend', target: 'php' },
    { source: 'backend', target: 'java' },
    { source: 'mobile', target: 'flutter' },
    { source: 'mobile', target: 'dart' },
    { source: 'db', target: 'postgres' },
    { source: 'db', target: 'mysql' },
    { source: 'tools', target: 'git' },
    { source: 'tools', target: 'github' },
    { source: 'tools', target: 'docker' },
    { source: 'tools', target: 'vite' },
    { source: 'tools', target: 'postman' },
  ],
}