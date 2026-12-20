import {
  BookOpen, Bot, Briefcase, Cloud, Code, Compass, Cpu, Database, Facebook,
  FolderOpen, Gauge, GitBranch, Github, Globe, GraduationCap, House, Layers,
  Linkedin, Mail, MapPin, Palette, Phone, Radio, Server, Shield, Smartphone,
  Target, User, Workflow, Wrench, Zap, Sparkles,
} from "lucide-react";

/**
 * Maps the string icon names used in portfolio.json to lucide components.
 * Add a new entry here when you introduce a new icon name in the JSON.
 */
const ICONS = {
  "book-open": BookOpen,
  bot: Bot,
  briefcase: Briefcase,
  cloud: Cloud,
  code: Code,
  compass: Compass,
  cpu: Cpu,
  database: Database,
  facebook: Facebook,
  "folder-open": FolderOpen,
  gauge: Gauge,
  "git-branch": GitBranch,
  github: Github,
  globe: Globe,
  "graduation-cap": GraduationCap,
  home: House,
  layers: Layers,
  linkedin: Linkedin,
  mail: Mail,
  "map-pin": MapPin,
  palette: Palette,
  phone: Phone,
  radio: Radio,
  server: Server,
  shield: Shield,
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
