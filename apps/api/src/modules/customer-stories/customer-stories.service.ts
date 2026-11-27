import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

const VISIBILITY_KEY = 'customer_stories_visible';

function parseArray(value: any): any[] {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function slugify(value: string): string {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80) || `story-${Date.now()}`;
}

@Injectable()
export class CustomerStoriesService {
  constructor(private prisma: PrismaService) {}

  private serialize(story: any) {
    return {
      ...story,
      metrics: parseArray(story.metrics),
      solution: parseArray(story.solution),
      result: parseArray(story.result),
    };
  }

  async getVisibleSetting(): Promise<boolean> {
    const setting = await this.prisma.siteSetting.findUnique({ where: { key: VISIBILITY_KEY } });
    if (!setting) return true;
    return String(setting.value).toLowerCase() !== 'false' && String(setting.value) !== '0';
  }

  async setVisibleSetting(visible: boolean) {
    const value = visible ? 'true' : 'false';
    const setting = await this.prisma.siteSetting.upsert({
      where: { key: VISIBILITY_KEY },
      create: { key: VISIBILITY_KEY, value },
      update: { value },
    });
    return { visible: value === 'true', updatedAt: setting.updatedAt };
  }

  async publicList() {
    const visible = await this.getVisibleSetting();
    if (!visible) return { visible: false, stories: [] };
    const stories = await this.prisma.customerStory.findMany({
      where: { isVisible: true },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });
    return { visible: true, stories: stories.map((s) => this.serialize(s)) };
  }

  async adminList() {
    const [visible, stories] = await Promise.all([
      this.getVisibleSetting(),
      this.prisma.customerStory.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] }),
    ]);
    return { visible, stories: stories.map((s) => this.serialize(s)) };
  }

  private normalize(dto: any, partial = false) {
    const data: any = {};
    const stringFields = ['name', 'role', 'org', 'location', 'sector', 'headline', 'quote', 'problem', 'videoUrl'];
    for (const key of stringFields) {
      if (dto[key] !== undefined && dto[key] !== null) data[key] = String(dto[key]);
    }
    if (dto.slug !== undefined && dto.slug !== null && String(dto.slug).trim()) data.slug = slugify(dto.slug);
    if (dto.isVisible !== undefined) data.isVisible = dto.isVisible === true || dto.isVisible === 'true' || dto.isVisible === 1 || dto.isVisible === '1';
    if (dto.sortOrder !== undefined) data.sortOrder = parseInt(String(dto.sortOrder), 10) || 0;
    for (const key of ['metrics', 'solution', 'result']) {
      if (dto[key] !== undefined) data[key] = JSON.stringify(parseArray(dto[key]));
    }
    if (!partial) {
      if (!data.name) throw new ConflictException('name required');
      if (!data.headline) throw new ConflictException('headline required');
      if (!data.quote) throw new ConflictException('quote required');
      if (!data.slug) data.slug = slugify(`${data.org || ''}-${data.name || ''}`);
      if (data.videoUrl === '') data.videoUrl = null;
    }
    return data;
  }

  async create(dto: any) {
    const data = this.normalize(dto);
    try {
      const story = await this.prisma.customerStory.create({ data });
      return this.serialize(story);
    } catch (e: any) {
      if (String(e?.message || '').includes('Unique')) throw new ConflictException('A story with that slug already exists');
      throw e;
    }
  }

  async update(id: string, dto: any) {
    const existing = await this.prisma.customerStory.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Customer story not found');
    const data = this.normalize(dto, true);
    if (data.slug && data.slug !== existing.slug) {
      const clash = await this.prisma.customerStory.findUnique({ where: { slug: data.slug } });
      if (clash) throw new ConflictException('A story with that slug already exists');
    }
    const story = await this.prisma.customerStory.update({ where: { id }, data });
    return this.serialize(story);
  }

  async remove(id: string) {
    const existing = await this.prisma.customerStory.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Customer story not found');
    await this.prisma.customerStory.delete({ where: { id } });
    return { deleted: true, id };
  }
}
