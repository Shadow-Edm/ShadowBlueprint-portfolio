import { useRef, useEffect, useState, useMemo } from 'react'
import ForceGraph2D from 'react-force-graph-2d'
import { toolboxData } from '../data/toolboxData'
import { useTheme } from '../context/ThemeContext'

const nodeDescriptions = {
  // Nœud central
  stack: 'Vue d’ensemble de ma stack technique. Clique sur une technologie pour en savoir plus.',

  // Catégories
  frontend: 'Technologies pour construire des interfaces utilisateur modernes et réactives.',
  backend: 'Technologies pour construire des applications côté serveur et des API robustes.',
  mobile: 'Technologies pour développer des applications mobiles multiplateformes.',
  db: 'Systèmes de gestion de bases de données relationnelles.',
  tools: 'Outils de développement, de versioning, de test et de déploiement.',

  // Technologies
  react: 'Bibliothèque JavaScript pour construire des interfaces utilisateur interactives.',
  tailwind: 'Framework CSS utility-first pour créer des designs modernes et responsives.',
  bootstrap: 'Framework CSS avec composants préconstruits et grille responsive.',
  laravel: 'Framework PHP MVC avec Eloquent, authentification et système de queues.',
  php: 'Langage de programmation côté serveur, utilisé pour le développement web.',
  flutter: 'Framework mobile multiplateforme de Google, basé sur Dart.',
  dart: 'Langage de programmation utilisé avec Flutter pour le développement mobile.',
  postgres: 'Système de gestion de bases de données relationnelles open source.',
  mysql: 'SGBD relationnel populaire, utilisé avec Laravel et WampServer.',
  git: 'Système de contrôle de version distribué pour suivre les modifications de code.',
  github: 'Plateforme d’hébergement de code et de collaboration avec Git.',
  docker: 'Plateforme de conteneurisation pour déployer des applications de manière isolée.',
  vite: 'Outil de build rapide pour les projets frontend modernes.',
  postman: 'Outil de test et de documentation d’API.',
  java: 'Langage de programmation orienté objet, utilisé pour des applications robustes.',
}

const NODE_RADIUS = {
  central: 28,
  category: 16,
  tech: 12,
}

function ToolboxGraph() {
  const { theme } = useTheme()
  const [selectedNode, setSelectedNode] = useState(null)
  const isDark = theme === 'dark'
  const graphRef = useRef()
  const imageCache = useRef({})

  // Clone des données + épinglage du nœud central
  const graphData = useMemo(() => {
    const cloned = {
        nodes: toolboxData.nodes.map((n) => ({ ...n })),
        links: toolboxData.links.map((l) => ({ ...l })),
    }

    // 1) Nœud central fixé à l'origine
    const central = cloned.nodes.find((n) => n.group === 'central')
    if (central) {
        central.fx = 0
        central.fy = 0
        central.x = 0
        central.y = 0
    }

    // 2) Catégories : anneau fixe autour du centre
    const CATEGORY_RADIUS = 190
    const categories = cloned.nodes.filter((n) => n.group === 'category')
    categories.forEach((cat, i) => {
        const angle = (i / categories.length) * 2 * Math.PI - Math.PI / 2
        cat.fx = Math.cos(angle) * CATEGORY_RADIUS
        cat.fy = Math.sin(angle) * CATEGORY_RADIUS
        cat.x = cat.fx
        cat.y = cat.fy
    })

    // 3) Map tech → catégorie parente
    const parentOf = new Map()
    cloned.links.forEach((link) => {
        const s = cloned.nodes.find((n) => n.id === link.source)
        const t = cloned.nodes.find((n) => n.id === link.target)
        if (!s || !t) return
        if (s.group === 'category' && t.group === 'tech') parentOf.set(t.id, s)
        if (t.group === 'category' && s.group === 'tech') parentOf.set(s.id, t)
    })

    // 4) Technologies : pré-positionnées en cercle autour de leur parent
    const ORBIT_RADIUS = 78
    const grouped = new Map()
    cloned.nodes
        .filter((n) => n.group === 'tech')
        .forEach((tech) => {
        const parent = parentOf.get(tech.id)
        if (!parent) return
        if (!grouped.has(parent.id)) grouped.set(parent.id, [])
        grouped.get(parent.id).push(tech)
        })

    grouped.forEach((techs, parentId) => {
        const parent = cloned.nodes.find((n) => n.id === parentId)
        if (!parent) return
        techs.forEach((tech, i) => {
        const angle = (i / techs.length) * 2 * Math.PI
        tech.x = parent.fx + Math.cos(angle) * ORBIT_RADIUS
        tech.y = parent.fy + Math.sin(angle) * ORBIT_RADIUS
        })
    })

    return cloned
    }, [])

  // Préchargement des logos
  useEffect(() => {
    const imgNodes = graphData.nodes.filter((n) => n.img)
    if (imgNodes.length === 0) return

    let loaded = 0
    const onDone = () => {
      loaded += 1
      if (loaded === imgNodes.length && graphRef.current) {
        graphRef.current.d3ReheatSimulation()
      }
    }

    imgNodes.forEach((node) => {
      const img = new Image()
      img.onload = () => {
        imageCache.current[node.id] = img
        onDone()
      }
      img.onerror = () => onDone()
      img.src = node.img
    })
  }, [graphData])

  // Configuration des forces pour un rendu orbital
  useEffect(() => {
    if (!graphRef.current) return

    const fg = graphRef.current
    const NODES = graphData.nodes
    const LINKS = graphData.links

    // Aucune force de lien (les lignes sont cachées et rien ne tire)
    fg.d3Force('link', null)

    // Répulsion douce entre technologies (pour les espacer sur l'orbite)
    const charge = fg.d3Force('charge')
    if (charge) charge.strength(-60)

    // Centrage très léger (sécurité, n'a quasi aucun effet)
    const center = fg.d3Force('center')
    if (center) center.strength(0.01)

    // Simulation qui ne s'arrête jamais, avec alpha plancher
    const keepAlive = setInterval(() => {
    if (graphRef.current) {
        graphRef.current.d3ReheatSimulation()
    }
    }, 2000)

    // Map tech → parent
    const parentOf = new Map()
    LINKS.forEach((link) => {
        const s =
        typeof link.source === 'object'
            ? link.source
            : NODES.find((n) => n.id === link.source)
        const t =
        typeof link.target === 'object'
            ? link.target
            : NODES.find((n) => n.id === link.target)
        if (!s || !t) return
        if (s.group === 'category' && t.group === 'tech') parentOf.set(t.id, s)
        if (t.group === 'category' && s.group === 'tech') parentOf.set(s.id, t)
    })

    const ORBIT_RADIUS = 78
    const ORBIT_STRENGTH = 0.12
    const TANGENTIAL_STRENGTH = 0.3

    const orbitForce = (alpha) => {
        NODES.forEach((node) => {
        if (node.group !== 'tech') return
        const parent = parentOf.get(node.id)
        if (!parent) return
        if (!Number.isFinite(parent.fx) || !Number.isFinite(parent.fy)) return
        if (!Number.isFinite(node.x) || !Number.isFinite(node.y)) return

        const dx = node.x - parent.fx
        const dy = node.y - parent.fy
        const dist = Math.sqrt(dx * dx + dy * dy) || 1

        const radialForce = (dist - ORBIT_RADIUS) * ORBIT_STRENGTH
        const ux = dx / dist
        const uy = dy / dist
        const tx = -uy
        const ty = ux

        node.vx =
            (node.vx || 0) -
            ux * radialForce * alpha +
            tx * TANGENTIAL_STRENGTH * alpha
        node.vy =
            (node.vy || 0) -
            uy * radialForce * alpha +
            ty * TANGENTIAL_STRENGTH * alpha
        })
    }

    fg.d3Force('orbit', orbitForce)
    fg.d3ReheatSimulation()

    // Recadre automatiquement la vue sur tout le graphe
    const timer = setTimeout(() => {
        if (graphRef.current) graphRef.current.zoomToFit(400, 80)
    }, 1200)

    return () => clearTimeout(timer)
    }, [graphData])

  const handleNodeClick = (node) => {
    setSelectedNode(node)
  }

  const drawNode = (node, ctx, globalScale) => {
    // Garde-fou : au tout premier tick, node.x/node.y peuvent être undefined
    if (!Number.isFinite(node.x) || !Number.isFinite(node.y)) return

    const radius = NODE_RADIUS[node.group] || 12
    const isCentral = node.group === 'central'
    const isTech = node.group === 'tech'
    const fontSize = Math.max(10 / globalScale, 3)
    const label = node.label

    // Halo autour du nœud central
    if (isCentral) {
        const gradient = ctx.createRadialGradient(
        node.x,
        node.y,
        radius,
        node.x,
        node.y,
        radius + 12
        )
        gradient.addColorStop(0, 'rgba(37, 99, 235, 0.5)')
        gradient.addColorStop(1, 'rgba(37, 99, 235, 0)')
        ctx.beginPath()
        ctx.arc(node.x, node.y, radius + 12, 0, 2 * Math.PI)
        ctx.fillStyle = gradient
        ctx.fill()
    }

    // Cercle principal
    ctx.beginPath()
    ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI)
    ctx.fillStyle = node.color
    ctx.fill()

    // Bordure subtile
    ctx.strokeStyle = isDark
        ? 'rgba(255, 255, 255, 0.2)'
        : 'rgba(15, 23, 42, 0.15)'
    ctx.lineWidth = 1.5 / globalScale
    ctx.stroke()

    // Logo dans le cercle pour les technologies
    if (isTech) {
        const img = imageCache.current[node.id]
        if (img) {
        const size = radius * 1.3
        ctx.drawImage(img, node.x - size / 2, node.y - size / 2, size, size)
        } else {
        // Fallback : première lettre du nom
        ctx.font = `bold ${fontSize * 1.4}px Sans-Serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = '#ffffff'
        ctx.fillText(label[0], node.x, node.y)
        }
    }

    // Étiquette
    ctx.font = `600 ${fontSize}px Sans-Serif`
    ctx.textAlign = 'center'

    if (isCentral) {
        ctx.textBaseline = 'middle'
        ctx.fillStyle = '#ffffff'
        ctx.fillText(label, node.x, node.y)
    } else {
        const labelY = node.y + radius + 5 / globalScale
        ctx.textBaseline = 'top'

        ctx.lineWidth = 3 / globalScale
        ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff'
        ctx.strokeText(label, node.x, labelY)

        ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a'
        ctx.fillText(label, node.x, labelY)
    }
    }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">

      {/* Graphe */}
      <div className="relative h-[600px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <ForceGraph2D
          ref={graphRef}
          graphData={graphData}
          nodeCanvasObject={drawNode}
          nodeCanvasObjectMode={() => 'replace'}
          nodeLabel={() => ''}
          linkVisibility={() => false}
          linkColor={(link) => {
            const sg = typeof link.source === 'object' ? link.source.group : null
            const tg = typeof link.target === 'object' ? link.target.group : null
            if (sg === 'central' || tg === 'central') {
              return isDark ? '#3b82f6' : '#2563eb'
            }
            return isDark ? '#475569' : '#cbd5e1'
          }}
          linkWidth={(link) => {
            const sg = typeof link.source === 'object' ? link.source.group : null
            const tg = typeof link.target === 'object' ? link.target.group : null
            if (sg === 'central' || tg === 'central') return 2
            return 1
          }}
          backgroundColor={isDark ? '#0f172a' : '#ffffff'}
          onNodeClick={handleNodeClick}
          cooldownTicks={Infinity}
          d3AlphaDecay={0.02}
          d3VelocityDecay={0.3}
          minZoom={0.4}
          maxZoom={3}
        />

        {/* Légende */}
        <div className="pointer-events-none absolute bottom-4 left-4 rounded-lg border border-slate-200 bg-white/90 px-3 py-2 text-xs backdrop-blur dark:border-slate-700 dark:bg-slate-950/90">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-900" />
            <span className="text-slate-600 dark:text-slate-300">Stack</span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
            <span className="text-slate-600 dark:text-slate-300">Catégorie</span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
            <span className="text-slate-600 dark:text-slate-300">Technologie</span>
          </div>
        </div>
      </div>

      {/* Panneau de détail */}
      <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {selectedNode ? (
          <>
            <div className="mb-4 flex items-center gap-3">
              <span
                className="h-4 w-4 shrink-0 rounded-full"
                style={{ backgroundColor: selectedNode.color }}
              />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {selectedNode.label}
              </h3>
            </div>
            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
              {nodeDescriptions[selectedNode.id] ||
                'Technologie utilisée dans mes projets.'}
            </p>
            <button
              type="button"
              onClick={() => setSelectedNode(null)}
              className="mt-auto rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Fermer
            </button>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="text-4xl">👆</div>
            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Clique sur un nœud du graphe pour voir sa description.
            </p>
          </div>
        )}
      </div>

    </div>
  )
}

export default ToolboxGraph