import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa6'
import { FiExternalLink, FiSmartphone, FiActivity, FiClipboard, FiLayers, FiFileText, FiMap } from 'react-icons/fi'
import GlassCard from './GlassCard'
import Button from './Button'

const projectMeta = {
  'eaglefly-holidays': {
    icon: FiMap,
    accent: 'from-teal-400/20 via-accent/10 to-transparent',
    tag: 'Travel · CRM · Web',
  },
  'office-gossip': {
    icon: FiLayers,
    accent: 'from-emerald-400/20 via-accent/10 to-transparent',
    tag: 'Full-Stack · Web · Android · iOS',
  },
  'tabletalk-bill': {
    icon: FiFileText,
    accent: 'from-orange-400/20 via-accent/10 to-transparent',
    tag: 'B2B SaaS · Billing · Web',
  },
  'my-gym-orbit': {
    icon: FiActivity,
    accent: 'from-accent/25 via-accent/10 to-transparent',
    tag: 'Fitness App',
  },
  'the-super-test': {
    icon: FiClipboard,
    accent: 'from-sky-400/20 via-accent/10 to-transparent',
    tag: 'Learning App',
  },
}

export default function ProjectCard({ project, index }) {
  const meta = projectMeta[project.id] || {
    icon: FiSmartphone,
    accent: 'from-accent/20 via-accent/10 to-transparent',
    tag: 'Mobile App',
  }
  const Icon = meta.icon
  const hasImage = Boolean(project.image)
  const isComingSoon = (key) => !project[key] && project.comingSoon?.includes(key)

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <GlassCard className="overflow-hidden p-0" hover={false}>
        {hasImage ? (
          <div className="relative overflow-hidden">
            <motion.img
              src={project.image}
              alt={project.name}
              className="h-40 w-full object-cover sm:h-48 md:h-56"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.5 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
          </div>
        ) : (
          <div
            className={`relative flex items-center gap-3 border-b border-border bg-gradient-to-r px-4 py-4 sm:gap-4 sm:px-5 sm:py-5 md:px-7 ${meta.accent}`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-dim text-accent sm:h-12 sm:w-12">
              <Icon size={22} />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-accent sm:text-xs">
                {meta.tag}
              </p>
              <h3 className="mt-0.5 truncate font-display text-xl font-semibold tracking-tight text-text sm:text-2xl md:text-[1.7rem]">
                {project.name}
              </h3>
            </div>
          </div>
        )}

        <div className="space-y-4 p-4 sm:space-y-5 sm:p-5 md:p-7">
          {hasImage && (
            <div>
              <h3 className="font-display text-xl font-semibold tracking-tight text-text sm:text-2xl md:text-3xl">
                {project.name}
              </h3>
            </div>
          )}

          <p className="text-sm leading-relaxed text-muted md:text-base">
            {project.overview}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-accent-dim px-3 py-1 text-xs text-accent"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-accent">
                Responsibilities
              </h4>
              <ul className="space-y-2 text-sm text-muted">
                {project.responsibilities.map((item) => (
                  <li key={item} className="leading-relaxed">
                    · {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-accent">
                Challenges Solved
              </h4>
              <ul className="space-y-2 text-sm text-muted">
                {project.challenges.map((item) => (
                  <li key={item} className="leading-relaxed">
                    · {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Key Features
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.features.map((feature) => (
                <span
                  key={feature}
                  className="rounded-full border border-border px-3 py-1 text-xs text-text/80"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {(project.github || project.liveDemo || project.playStore || project.appStore || project.comingSoon?.length) && (
            <div className="flex flex-wrap gap-3 pt-1">
              {project.playStore && (
                <Button href={project.playStore} target="_blank" rel="noopener noreferrer">
                  <FiExternalLink />
                  Play Store
                </Button>
              )}
              {project.appStore && (
                <Button href={project.appStore} target="_blank" rel="noopener noreferrer">
                  <FiExternalLink />
                  App Store
                </Button>
              )}
              {project.liveDemo && (
                <Button href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                  <FiExternalLink />
                  {project.liveDemoLabel || 'Live Demo'}
                </Button>
              )}
              {isComingSoon('playStore') && (
                <Button variant="ghost" disabled>
                  <FiSmartphone />
                  Android · Coming Soon
                </Button>
              )}
              {isComingSoon('appStore') && (
                <Button variant="ghost" disabled>
                  <FiSmartphone />
                  iOS · Coming Soon
                </Button>
              )}
              {project.github && (
                <Button href={project.github} target="_blank" rel="noopener noreferrer" variant="secondary">
                  <FaGithub />
                  GitHub
                </Button>
              )}
            </div>
          )}
        </div>
      </GlassCard>
    </motion.article>
  )
}
