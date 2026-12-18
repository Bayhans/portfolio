// Icons for the project map: brand logos where they exist (Simple Icons), Lucide for everything else.
import {
  AppWindow,
  BookOpen,
  Braces,
  Briefcase,
  Cpu,
  Eye,
  IdCard,
  Keyboard,
  Newspaper,
  Nfc,
  Pizza,
  Plug,
  Printer,
  Server,
  Ship,
  Split,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  siDocker,
  siDotnet,
  siEspressif,
  siMysql,
  siNextdotjs,
  siOpenscad,
  siPhp,
  siPostgresql,
  siReact,
  siRedis,
  siStmicroelectronics,
  siTailwindcss,
  siTypescript,
  siVite,
  siWordpress,
} from "simple-icons";

type Brand = { path: string };

const techIcons: Record<string, Brand | LucideIcon> = {
  react: siReact,
  typescript: siTypescript,
  nextjs: siNextdotjs,
  tailwind: siTailwindcss,
  vite: siVite,
  dotnet: siDotnet,
  aspnet: Server,
  cqrs: Split,
  wpf: AppWindow,
  php: siPhp,
  wordpress: siWordpress,
  postgres: siPostgresql,
  mysql: siMysql,
  redis: siRedis,
  docker: siDocker,
  esp32: siEspressif,
  stm32: siStmicroelectronics,
  espidf: Cpu,
  nfc: Nfc,
  corepublish: Newspaper,
  twig: Braces,
  openscad: siOpenscad,
  printing: Printer,
};

export const hubIcons: Record<string, LucideIcon> = {
  book: BookOpen,
  truck: Truck,
  keyboard: Keyboard,
  pizza: Pizza,
  briefcase: Briefcase,
};

/** Draws an icon centred on (0, 0) inside an SVG, `size` units wide */
export const workIcons: Record<string, LucideIcon> = { users: Users, card: IdCard, plug: Plug, ship: Ship, eye: Eye };

/** Draws an icon centred on (0, 0) inside an SVG, `size` units wide */
export function SvgIcon({ icon, size, className }: { icon: Brand | LucideIcon; size: number; className?: string }) {
  const half = size / 2;
  if ("path" in icon) {
    // Simple Icons use a 24×24 filled path
    return (
      <path
        d={icon.path}
        transform={`translate(${-half} ${-half}) scale(${size / 24})`}
        fill="currentColor"
        className={className}
        aria-hidden="true"
      />
    );
  }
  const Icon = icon;
  return (
    <g transform={`translate(${-half} ${-half})`} className={className}>
      <Icon width={size} height={size} aria-hidden="true" />
    </g>
  );
}

export const techIcon = (id: string) => techIcons[id] ?? Braces;
