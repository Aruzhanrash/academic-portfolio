import { useEffect, type RefObject } from 'react'

export function useSectionReveal(main: RefObject<HTMLElement>) {
  useEffect(() => {
    if (!main.current || typeof IntersectionObserver !== 'function' ||
      typeof Element.prototype.animate !== 'function') return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const animations = new Set<Animation>()
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (motion.matches || target.matches(':focus-within')) continue

        const animation = target.animate(
          [{ opacity: .65, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 380, easing: 'ease-out' },
        )
        animations.add(animation)
        animation.finished.then(
          () => animations.delete(animation),
          () => animations.delete(animation),
        )
      }
    }, { rootMargin: '0px 0px -12px' })

    function stopAnimations() {
      for (const animation of animations) animation.cancel()
      animations.clear()
    }

    main.current.querySelectorAll('section:not(.hero)').forEach(section => observer.observe(section))
    motion.addEventListener('change', stopAnimations)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', stopAnimations)
      stopAnimations()
    }
  }, [main])
}
