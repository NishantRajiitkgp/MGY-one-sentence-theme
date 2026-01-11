export enum ModuleType {
  CALM = 'calm',
  FOCUS = 'focused',
  HEAL = 'healed',
  DISCIPLINE = 'disciplined',
  SELF = 'self',
}

export interface SectionProps {
  id: string;
  className?: string;
}

export interface ModuleProps {
  isActive?: boolean;
}