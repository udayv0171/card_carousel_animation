import { useEffect, useId, useRef, useState, type PointerEvent } from 'react'
import type { Service } from './services'
import styles from './OurServices.module.css'

const hoverIntentMs = 50

function ServicePreview({ preview }: { preview: NonNullable<Service['preview']> }) {
  return (
    <div className={styles.preview}>
      <div className={styles.crop}>
        <img src={preview.src} alt={preview.alt} />
      </div>
    </div>
  )
}

interface PanelProps {
  service: Service
  active: boolean
  layer: number
  onActivate: () => void
  onHover: (event: PointerEvent<HTMLButtonElement>) => void
}

function ServicePanel({ service, active, layer, onActivate, onHover }: PanelProps) {
  const contentId = useId()
  // The Figma labels use a capital O as the leading glyph.
  const label = service.number.replace(/^0/, 'O')

  return (
    <article className={styles.panel} data-active={active} style={{ zIndex: layer }}>
      <div className={styles.surface} aria-hidden="true">
        <svg className={styles.outline} width="100%" height="100%">
          <rect width="100%" height="100%" />
        </svg>
      </div>
      <h3>
        <button
          type="button"
          className={styles.trigger}
          aria-label={service.title}
          aria-expanded={active}
          aria-controls={contentId}
          onClick={onActivate}
          onPointerMove={onHover}
        >
          <span className={styles.collapsed} aria-hidden="true">
            <span className={styles.number}>{label}</span>
            <span className={styles.verticalTitle}>{service.title}</span>
          </span>
        </button>
      </h3>
      <div className={styles.viewport} id={contentId} aria-hidden={!active}>
        <div className={styles.expanded}>
          {service.background && (
            <img className={styles.background} src={service.background} alt="" />
          )}
          <div className={styles.copy}>
            <span className={styles.number} aria-hidden="true">{label}</span>
            <div className={styles.title} aria-hidden="true">{service.title}</div>
            {service.description && <p className={styles.description}>{service.description}</p>}
          </div>
          {service.preview && <ServicePreview preview={service.preview} />}
        </div>
      </div>
    </article>
  )
}

export function ServicesAccordion({ services }: { services: readonly Service[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const pending = useRef<{ index: number; timer: number } | null>(null)
  const pointer = useRef<{ x: number; y: number } | null>(null)

  function cancelHover() {
    if (pending.current) window.clearTimeout(pending.current.timer)
    pending.current = null
  }

  useEffect(() => cancelHover, [])

  function activate(index: number) {
    cancelHover()
    setActiveIndex(index)
  }

  function hover(index: number, event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse' || event.buttons !== 0) return

    // A sliding boundary can fire pointerenter without user movement.
    const { clientX: x, clientY: y } = event
    if (pointer.current?.x === x && pointer.current.y === y) return
    pointer.current = { x, y }
    if (pending.current?.index === index) return

    cancelHover()
    if (index !== activeIndex) {
      pending.current = {
        index,
        timer: window.setTimeout(() => activate(index), hoverIntentMs),
      }
    }
  }

  return (
    <div
      className={styles.accordion}
      onPointerLeave={() => {
        pointer.current = null
        cancelHover()
      }}
      onPointerCancel={cancelHover}
      onPointerDown={cancelHover}
      onKeyDown={cancelHover}
    >
      {services.map((service, index) => (
        <ServicePanel
          key={service.number}
          service={service}
          active={index === activeIndex}
          layer={services.length - Math.abs(index - activeIndex)}
          onActivate={() => activate(index)}
          onHover={event => hover(index, event)}
        />
      ))}
    </div>
  )
}
