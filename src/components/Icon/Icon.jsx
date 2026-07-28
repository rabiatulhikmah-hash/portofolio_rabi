import {
  Snowflake, Sparkles, Code2, Server, Database, Wrench, Layers,
  Github, Linkedin, Mail, Phone, MapPin, ExternalLink, ArrowRight,
  GraduationCap, Award, ChevronDown, ChevronUp, Menu, X,
  Newspaper, Coffee, Trees, TrendingUp, MonitorSmartphone, Shirt,
  Users, Briefcase, GitBranch, Cloud, Terminal, Boxes,
  Send, Loader2, CheckCircle2, AlertCircle,
} from 'lucide-react';

const ICON_MAP = {
  snowflake: Snowflake,
  sparkles: Sparkles,
  'code-2': Code2,
  server: Server,
  database: Database,
  wrench: Wrench,
  layers: Layers,
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
  'map-pin': MapPin,
  'external-link': ExternalLink,
  'arrow-right': ArrowRight,
  'graduation-cap': GraduationCap,
  award: Award,
  'chevron-down': ChevronDown,
  'chevron-up': ChevronUp,
  menu: Menu,
  x: X,
  send: Send,
  loader: Loader2,
  'check-circle': CheckCircle2,
  'alert-circle': AlertCircle,
  newspaper: Newspaper,
  coffee: Coffee,
  trees: Trees,
  'trending-up': TrendingUp,
  'monitor-smartphone': MonitorSmartphone,
  shirt: Shirt,
  users: Users,
  briefcase: Briefcase,
  'git-branch': GitBranch,
  cloud: Cloud,
  terminal: Terminal,
  boxes: Boxes,
};

export default function Icon({ name, size = 20, ...rest }) {
  const Cmp = ICON_MAP[name];
  if (!Cmp) return null;
  return <Cmp size={size} {...rest} />;
}
