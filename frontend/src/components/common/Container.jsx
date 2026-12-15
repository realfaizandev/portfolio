import { cn } from '../../utils/cn'

export default function Container({ children, className, as: Component = 'div', ...props }) {
  return (
    <Component className={cn('mx-auto w-full max-w-[1260px] px-5 sm:px-6 lg:px-8', className)} {...props}>
      {children}
    </Component>
  )
}
