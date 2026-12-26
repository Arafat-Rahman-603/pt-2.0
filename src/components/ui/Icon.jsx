import {
  Bot, Briefcase, Cloud, Code, Compass, Cpu, Database, Facebook,
  FolderOpen, Github, Globe, House, Linkedin, Mail, MapPin, Palette,
  Phone, Server, Smartphone, Target, User, Workflow, Wrench, Zap, Sparkles,
} from "lucide-react";

/**
 * Maps the string icon names used in portfolio.json to lucide components.
 * Add a new entry here when you introduce a new icon name in the JSON.
 */
const ICONS = {
  bot: Bot,
  briefcase: Briefcase,
  cloud: Cloud,
  code: Code,
  compass: Compass,
  cpu: Cpu,
  database: Database,
  facebook: Facebook,
  "folder-open": FolderOpen,
  github: Github,
  globe: Globe,
  home: House,
  linkedin: Linkedin,
  mail: Mail,
  "map-pin": MapPin,
  palette: Palette,
  phone: Phone,
  server: Server,
  smartphone: Smartphone,
  target: Target,
  user: User,
  workflow: Workflow,
  wrench: Wrench,
  zap: Zap,
};

export default function Icon({ name, ...props }) {
  const Cmp = ICONS[name] ?? Sparkles;
  return <Cmp aria-hidden="true" {...props} />;
}
