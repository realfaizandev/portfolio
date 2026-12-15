import { FaBehance, FaDribbble, FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'

export default function SocialIcon({ platform, className = 'h-4 w-4' }) {
  switch (platform) {
    case 'github':
      return <FaGithub className={className} aria-hidden="true" />
    case 'linkedin':
      return <FaLinkedinIn className={className} aria-hidden="true" />
    case 'behance':
      return <FaBehance className={className} aria-hidden="true" />
    case 'dribbble':
      return <FaDribbble className={className} aria-hidden="true" />
    case 'twitter':
      return <FaXTwitter className={className} aria-hidden="true" />
    default:
      return null
  }
}
