import { FiExternalLink } from 'react-icons/fi'
import { experience } from '../data'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import TimelineItem from '../components/TimelineItem'

// Set "hidden": true on an entry in experience.json to keep it but not show it.
const visibleItems = experience.items.filter((item) => !item.hidden)

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="container-max">
        <SectionHeading title={experience.title} subtitle={experience.subtitle} />

        <div className="space-y-6">
          {visibleItems.map((item, index) => (
            <TimelineItem
              key={item.id}
              index={index}
              title={item.role}
              subtitle={[item.company, item.companyType, item.employmentType]
                .filter(Boolean)
                .join(' · ')}
              meta={item.location}
              period={`${item.startDate} – ${item.current ? 'Present' : item.endDate}`}
              body={
                <>
                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted md:text-base">
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                  {item.links?.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {item.links.map((link) => (
                        <Button
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="secondary"
                        >
                          <FiExternalLink />
                          {link.label}
                        </Button>
                      ))}
                    </div>
                  )}
                </>
              }
            />
          ))}
        </div>
      </div>
    </section>
  )
}
