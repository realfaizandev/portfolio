import { useScrollPosition } from '../../hooks/useScrollPosition'

export default function ScrollProgress() {
  const { progress } = useScrollPosition(20)

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-accent transition-transform duration-75 ease-out will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}
