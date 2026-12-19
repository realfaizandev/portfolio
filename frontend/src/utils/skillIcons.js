import {
  CodeIcon,
  Compass01Icon,
  CpuIcon,
  Layers01Icon,
  PaintBoardIcon,
  PenTool02Icon,
  SparklesIcon,
} from '@hugeicons/core-free-icons'

const DOMAIN_ICONS = {
  autocad: PenTool02Icon,
  'ui-ux-design': PaintBoardIcon,
  'frontend-development': CodeIcon,
  'web-development': CpuIcon,
  'creative-development': SparklesIcon,
  'design-tools': Layers01Icon,
  'development-tools': Compass01Icon,
}

/**
 * Returns the Hugeicons icon data for a skill domain id, with a safe fallback
 * so renaming or adding a skill id in data/skills.js cannot crash rendering.
 */
export function getDomainIcon(id) {
  return DOMAIN_ICONS[id] ?? PaintBoardIcon
}
