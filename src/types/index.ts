export interface Chapter {
  id: string;
  time: string;
  seconds: number;
  title: string;
}

export interface PodcastInfo {
  name: string;
  episode: string;
  host: string;
  guest: string;
  cover: string | null;
}

export type TemplateType = 'dark' | 'note' | 'retro' | 'minimal';
export type SizeType = 'portrait' | 'square';

export interface CardState {
  podcast: PodcastInfo;
  chapters: Chapter[];
  template: TemplateType;
  size: SizeType;
  rawChapterText: string;
}

export interface ExportRecord {
  id: string;
  podcastName: string;
  episode: string;
  template: TemplateType;
  size: SizeType;
  exportedAt: number;
}

export interface TemplateMeta {
  id: TemplateType;
  name: string;
  preview: string;
}

export interface SizeMeta {
  id: SizeType;
  name: string;
  desc: string;
}

export const TEMPLATES: TemplateMeta[] = [
  { id: 'dark', name: '深色播客风', preview: 'bg-gradient-to-br from-zinc-900 via-purple-900/20 to-zinc-900' },
  { id: 'note', name: '知识笔记风', preview: 'bg-amber-50' },
  { id: 'retro', name: '复古磁带风', preview: 'bg-gradient-to-br from-orange-200 to-amber-300' },
  { id: 'minimal', name: '极简时间轴风', preview: 'bg-white' },
];

export const SIZES: SizeMeta[] = [
  { id: 'portrait', name: '竖版 9:16', desc: '微博、小红书' },
  { id: 'square', name: '方形 1:1', desc: '朋友圈、Instagram' },
];

export const TEMPLATE_NAMES: Record<TemplateType, string> = TEMPLATES.reduce(
  (acc, t) => ({ ...acc, [t.id]: t.name }),
  {} as Record<TemplateType, string>
);

export const SIZE_NAMES: Record<SizeType, string> = SIZES.reduce(
  (acc, s) => ({ ...acc, [s.id]: s.name }),
  {} as Record<SizeType, string>
);
