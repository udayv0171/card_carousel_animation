import { useId } from 'react'
import { ServicesAccordion } from './ServicesAccordion'
import { services } from './services'
import styles from './OurServices.module.css'

function SectionHeader({ headingId }: { headingId: string }) {
  return (
    <header className={styles.header}>
      <h2 id={headingId}>Our<br />Services</h2>
      <p>
        Technology solutions built around your business needs, from digital
        product development to AI integration and enterprise systems.
      </p>
    </header>
  )
}

export function OurServices() {
  const headingId = useId()

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.frame}>
        <SectionHeader headingId={headingId} />
        <ServicesAccordion services={services} />
      </div>
    </section>
  )
}
