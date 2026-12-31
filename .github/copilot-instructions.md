# GitHub Copilot Instructions — Portfolio Edmond Daryl Djiaha

## Project Overview

Portfolio personnel de **Edmond Daryl Djiaha**, développeur logiciel basé à Douala.
Application **single-page (SPA)** construite avec **React 19** et **Vite 8**, déployée sur **Vercel**.

Le site est **bilingue (français / anglais)** et propose un **thème clair / sombre** persistant.
Une page **CV interactive** est générée depuis les mêmes composants que le site, avec une version
imprimable A4 (`window.print()`).

Le portfolio met en avant :
- les projets personnels (EtudiLog Douala, application Flutter de suivi des licences) ;
- la stack technique sous forme de **graphe orbital interactif** (`react-force-graph-2d`) ;
- le parcours académique et professionnel ;
- un formulaire de contact (statique pour l'instant).

---

## Tech Stack

| Outil | Version / Rôle |
|---|---|
| **React** | 19.2.8 — composants fonctionnels et hooks uniquement, pas de classes |
| **Vite** | 8.x — build tool, HMR |
| **Tailwind CSS** | 4.x — styling utility-first via `@tailwindcss/vite` |
| **React Router** | 8.x — routage client (`BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `Outlet`) |
| **react-icons** | 5.x — icônes Font Awesome et Simple Icons |
| **react-force-graph-2d** | 1.29.x — graphe de forces 2D (Canvas) pour la Toolbox |
| **React Compiler** | `babel-plugin-react-compiler` — optimisation automatique des rendus |
| **ESLint** | 10.x — config flat, règles React Hooks + React Refresh |
| **JavaScript** | Pur (pas de TypeScript) — le projet est en `.jsx` |

---

## Repository Structure
src/
├── components/
│ ├── MainLayout.jsx # Navbar + Outlet + Footer pour les pages publiques
│ ├── Navbar.jsx # Navigation, toggle thème, LanguageSwitcher
│ ├── Footer.jsx # Pied de page
│ ├── Hero.jsx # Section d'accueil (toujours sombre)
│ ├── FeaturedProjects.jsx # 2 cartes de projets phares sur la page d'accueil
│ ├── About.jsx # Présentation personnelle
│ ├── Skills.jsx # Grille de compétences (cartes + tags)
│ ├── Education.jsx # Timeline de formation
│ ├── Projects.jsx # Galerie complète + lightbox
│ ├── Contact.jsx # Coordonnées + formulaire
│ ├── ToolboxGraph.jsx # Graphe orbital interactif de la stack
│ ├── ShadowBlueprintIcon.jsx # Logo SVG du site
│ └── ScrollToTop.jsx # Réinitialise le scroll entre les routes
├── context/
│ ├── ThemeContext.jsx # Thème clair/sombre (localStorage + classe .dark)
│ └── LanguageContext.jsx # Langue FR/EN (localStorage + attribut <html lang>)
├── data/
│ └── toolboxData.js # Nœuds et liens du graphe Toolbox
├── i18n/
│ └── translations.js # Dictionnaire FR/EN structuré par sections
├── pages/
│ ├── HomePage.jsx # Hero + FeaturedProjects
│ ├── AboutPage.jsx # About + Toolbox + Skills + Education
│ ├── ProjectsPage.jsx # Projects
│ ├── ContactPage.jsx # Contact
│ └── CV.jsx # CV interactif + version imprimable A4
├── App.jsx # BrowserRouter + Routes
├── main.jsx # Point d'entrée (ThemeProvider > LanguageProvider > App)
└── index.css # Tailwind + règles d'impression @media print

text

---

## Commands

```bash
npm run dev      # Serveur de développement Vite (port 5173)
npm run build    # Build de production dans dist/
npm run preview  # Aperçu du build de production
npm run lint     # Analyse ESLint
Après l'ajout d'une dépendance ou un changement de configuration, supprimer le cache Vite
avec rm -rf node_modules/.vite puis relancer npm run dev résout la plupart des erreurs
de résolution d'imports.

Coding Conventions
Composants fonctionnels uniquement — pas de classes.

Exports par défaut pour les composants (export default ComponentName).

Nommage : composants en PascalCase (Hero.jsx, ToolboxGraph.jsx), hooks en camelCase préfixés par use (useTheme, useLanguage).

Hooks : useState, useEffect, useMemo, useRef, useContext — pas de bibliothèque de state management externe.

Imports relatifs : attention aux chemins. Un composant dans src/pages/ doit utiliser ../components/... (pas ./components/...). Un composant dans src/components/ utilise ./AutreComposant ou ../context/....

Props : passer les callbacks et données par props plutôt que par des variables globales.

Pas de any (le projet est en JavaScript, mais éviter les types implicites non contrôlés).

Commentaires : en français, courts et utiles. Les commentaires de code existants sont en français.

State & Context
ThemeContext
Expose { theme, toggleTheme } via useTheme().

theme vaut 'light' ou 'dark'.

Persistance dans localStorage sous la clé theme.

Ajoute/retire la classe dark sur document.documentElement (<html>).

Un script anti-FOUC dans index.html applique la classe dark avant le chargement de React.

LanguageContext
Expose { lang, setLang, toggleLanguage, t } via useLanguage().

lang vaut 'fr' ou 'en'.

Persistance dans localStorage sous la clé lang.

Met à jour document.documentElement.lang à chaque changement.

t(key) retourne la traduction correspondante ou la clé brute si absente (avec un console.warn en dev).

Les clés sont organisées par section : nav.home, hero.role, skills.items.react.description, etc.

Routing
BrowserRouter est placé dans App.jsx, pas dans main.jsx.

Les providers (ThemeProvider, LanguageProvider) sont au-dessus du routeur dans main.jsx.

Routes publiques (/, /about, /projects, /contact) partagent MainLayout (Navbar + Footer).

La route /cv utilise un layout dédié (sans Navbar/Footer du site).

ScrollToTop gère le retour en haut de page et le scroll fluide vers les ancres (#competences, #formation).

Utiliser Link et NavLink (jamais <a href> pour les routes internes).

Styling & Theme
Tailwind CSS v4 avec @tailwindcss/vite. Pas de fichier tailwind.config.js classique.

Le dark mode est activé via @custom-variant dark (&:where(.dark, .dark *)); dans index.css.

Palette principale : slate-950 (fonds sombres), slate-100 / white (fonds clairs), blue-600 (accent), blue-400 (accent en sombre).

Hero et Footer restent toujours sombres (bg-slate-950) dans les deux thèmes.

Les sections claires deviennent dark:bg-slate-950 ou dark:bg-slate-900 en mode sombre.

Utiliser systématiquement les variants dark: sur les fonds, textes, bordures et ombres.

Les cartes utilisent rounded-2xl, border, shadow-sm, et des transitions hover:-translate-y-1 hover:shadow-xl.

Ne pas introduire de nouvelles couleurs sans raison : rester dans la palette slate + blue.

Internationalization (i18n)
Toutes les chaînes visibles doivent passer par t('section.cle').

Le fichier src/i18n/translations.js contient exactement la même structure pour fr et en.

Les noms propres et technologies (React, Laravel, EtudiLog Douala, Douala) ne se traduisent pas — ils restent dans le JSX.

Pour les listes (compétences, formations, screenshots), utiliser des IDs stables (react, bts, accueil) et itérer avec t(\skills.items.${id}.description`)`.

En cas de clé manquante, t() retourne la clé brute et logge un warning en développement.

Data Visualization (ToolboxGraph)
Le graphe est rendu avec ForceGraph2D de react-force-graph-2d (Canvas).

Les données sont dans src/data/toolboxData.js : nodes (central, category, tech) et links.

Rendu personnalisé via nodeCanvasObject :

nœud central « Stack » épinglé à l'origine (fx = fy = 0) ;

catégories épinglées sur un anneau de rayon CATEGORY_RADIUS (200) ;

technologies positionnées manuellement à chaque tick (onEngineTick) sur une orbite de rayon ORBIT_RADIUS (90) autour de leur catégorie parente.

Les lignes de liaison sont masquées (linkVisibility={() => false}).

La simulation est maintenue active (cooldownTicks={Infinity} + d3ReheatSimulation() périodique).

Le thème pilote les couleurs de fond, de liens et de texte, mais les nœuds gardent leur couleur node.color.

Les logos sont chargés depuis cdn.simpleicons.org en blanc (/ffffff) pour contraster sur les cercles bleus. Fallback : première lettre du nom.

Un panneau latéral affiche la description du nœud cliqué via t('toolbox.descriptions.<id>').

CV & Print
La page /cv contient deux versions : une version écran responsive et une version imprimable A4 (cv-print).

Les styles d'impression sont dans index.css sous @media print.

Les éléments marqués cv-no-print sont masqués à l'impression.

Le bouton « Télécharger PDF » pointe vers /cv?print=1 et déclenche window.print() automatiquement.

Ne pas casser la mise en page A4 (210mm × 297mm) : éviter les marges négatives ou les débordements.

Le graphe Toolbox n'est pas inclus dans la version imprimée (trop lourd et non rendu par le navigateur).

What to Avoid
Ne pas ajouter de BrowserRouter en double (un seul, dans App.jsx).

Ne pas mettre les providers sous le routeur : ThemeProvider et LanguageProvider doivent envelopper <App /> dans main.jsx.

Ne pas utiliser fg.d3AlphaTarget() ou d'autres méthodes inexistantes sur le ref de ForceGraph2D. Les paramètres de simulation se passent en props (d3AlphaDecay, d3VelocityDecay, cooldownTicks). Seules d3Force() et d3ReheatSimulation() sont disponibles sur le ref.

Ne pas oublier Number.isFinite(node.x) dans drawNode : au premier tick, les coordonnées peuvent être undefined et createRadialGradient lève une erreur.

Ne pas utiliser ./components/... depuis un fichier dans src/pages/ : utiliser ../components/....

Ne pas introduire de nouvelle bibliothèque de state management (Zustand, Redux, etc.) sans nécessité : les Contexts suffisent.

Ne pas utiliser de class components ni de React.FC explicite (le projet est en JavaScript).

Ne pas modifier la palette sans respecter la charte slate + blue.

Ne pas oublier les variants dark: sur tout nouveau composant visible.

Ne pas ajouter de balise <meta name="google" content="notranslate"> : le site est bilingue et doit rester traduisible par Google. L'attribut lang est mis à jour dynamiquement par LanguageContext.

Additional Notes
Le projet utilise React Compiler (babel-plugin-react-compiler) : les optimisations de rendu sont automatiques, inutile d'ajouter React.memo ou useCallback sans raison mesurée.

Le fichier CLAUDE.md à la racine contient un guide de développement complémentaire (commandes, stack, points d'attention). Les deux fichiers peuvent coexister.

Les captures d'écran des projets sont dans public/projects/ (etudilog-accueil.png, etudilog-logements.png, etudilog-apropos.png).

Le logo du site est public/shadowblueprint.svg, utilisé comme favicon et dans la Navbar/Footer.

Le formulaire de contact est actuellement statique (pas de backend). Ne pas ajouter de logique d'envoi sans discussion préalable.

Lors d'un git push, Vercel redéploie automatiquement. Vérifier que npm run build passe localement avant de pousser.
