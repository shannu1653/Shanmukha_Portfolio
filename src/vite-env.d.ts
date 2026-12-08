/// <reference types="vite/client" />

declare module 'lucide-react' {
  import type { ComponentType, SVGProps } from 'react'
  export type LucideProps = SVGProps<SVGSVGElement> & {
    size?: string | number
    strokeWidth?: string | number
    absoluteStrokeWidth?: boolean
  }
  export const ArrowRightIcon: ComponentType<LucideProps>
  export const ArrowUpRightIcon: ComponentType<LucideProps>
  export const MenuIcon: ComponentType<LucideProps>
  export const XIcon: ComponentType<LucideProps>
  export const Github: ComponentType<LucideProps>
  export const ExternalLink: ComponentType<LucideProps>
  const icons: Record<string, ComponentType<LucideProps>>
  export default icons
}
