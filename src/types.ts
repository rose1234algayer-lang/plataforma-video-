export interface MetricItem {
  id: string;
  icon: string;
  value: string;
  label: string;
  color?: string;
  bgIcon?: string;
}

export interface SubjectPerformance {
  id: string;
  name: string;
  percentage: number;
  isTop?: boolean;
}

export interface QuickAccessItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  iconName: string;
  highlighted?: boolean;
}

export interface SubjectItem {
  id: string;
  icon: string;
  title: string;
  badge?: string;
}
