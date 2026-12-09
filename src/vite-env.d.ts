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
  export const Maximize2: ComponentType<LucideProps>
  export const FileText: ComponentType<LucideProps>
  export const Briefcase: ComponentType<LucideProps>
  export const FolderGit2: ComponentType<LucideProps>
  export const MapPin: ComponentType<LucideProps>
  export const Phone: ComponentType<LucideProps>
  export const Send: ComponentType<LucideProps>
  export const ThumbsUp: ComponentType<LucideProps>
  export const ThumbsDown: ComponentType<LucideProps>
  export const MailOpen: ComponentType<LucideProps>
  export const RotateCcw: ComponentType<LucideProps>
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
  export const BrowserRouter: ComponentType<{ children?: ReactNode }>
  export const Routes: ComponentType<{ children?: ReactNode }>
  export const Route: ComponentType<{ path: string; element: ReactNode }>
  export function useLocation(): { pathname: string; search: string; hash: string }
}
