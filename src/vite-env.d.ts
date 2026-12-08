/// <reference types="vite/client" />

declare module 'lucide-react' {
  import type { ComponentType, SVGProps } from 'react'
  export type LucideProps = SVGProps<SVGSVGElement> & {
    size?: string | number
    strokeWidth?: string | number
    absoluteStrokeWidth?: boolean
  }
  export const ArrowLeftIcon: ComponentType<LucideProps>
  export const ArrowRightIcon: ComponentType<LucideProps>
  export const ArrowUpRightIcon: ComponentType<LucideProps>
  export const MenuIcon: ComponentType<LucideProps>
  export const XIcon: ComponentType<LucideProps>
  export const Github: ComponentType<LucideProps>
  export const Linkedin: ComponentType<LucideProps>
  export const ExternalLink: ComponentType<LucideProps>
  export const Download: ComponentType<LucideProps>
  export const Mail: ComponentType<LucideProps>
  export const ChevronLeft: ComponentType<LucideProps>
  export const ChevronRight: ComponentType<LucideProps>
  export const X: ComponentType<LucideProps>
  export const Award: ComponentType<LucideProps>
  export const Code2: ComponentType<LucideProps>
  export const Layout: ComponentType<LucideProps>
  export const Server: ComponentType<LucideProps>
  export const Database: ComponentType<LucideProps>
  export const Layers: ComponentType<LucideProps>
  export const Users: ComponentType<LucideProps>
  export const GraduationCap: ComponentType<LucideProps>
  export const BookOpen: ComponentType<LucideProps>
  export const Send: ComponentType<LucideProps>
  const icons: Record<string, ComponentType<LucideProps>>
  export default icons
}

declare module 'react-router-dom' {
  import type { ComponentType, ReactNode } from 'react'
  export interface LinkProps {
    to: string
    className?: string
    style?: React.CSSProperties
    onClick?: () => void
    children?: ReactNode
    'aria-label'?: string
  }
  export const Link: ComponentType<LinkProps>
  export const NavLink: ComponentType<any>
  export const HashRouter: ComponentType<{ children?: ReactNode }>
  export const Routes: ComponentType<{ children?: ReactNode }>
  export const Route: ComponentType<{ path: string; element: ReactNode }>
  export function useLocation(): { pathname: string; search: string; hash: string }
}
