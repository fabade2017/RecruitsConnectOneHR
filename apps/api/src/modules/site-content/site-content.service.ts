import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

export const DEFAULT_CONTACT = {
  visible: true,
  headline: 'Talk to us',
  description: 'Book a 15-minute demo, or ask about migrating from your current payroll system.',
  email: 'hello@recruitconnect.ng',
  phone: '+234 800 123 4567 (Lagos)',
  address: 'Victoria Island, Lagos • Remote worldwide',
  whatsapp: '2348001234567',
  formTitle: 'Book your demo',
  formDescription: 'Tell us a little about your workforce and we will come prepared.',
  badges: ['₦0 setup fee', '48-hour migration', 'Works on any device', 'Guided onboarding'],
};

const CONTACT_KEY = 'contact_section';

@Injectable()
export class SiteContentService {
  constructor(private prisma: PrismaService) {}

  async getContact() {
    const setting = await this.prisma.siteSetting.findUnique({ where: { key: CONTACT_KEY } });
    if (!setting) return { ...DEFAULT_CONTACT, badges: [...DEFAULT_CONTACT.badges] };
    try {
      const saved = JSON.parse(setting.value);
      return {
        ...DEFAULT_CONTACT,
        ...saved,
        badges: Array.isArray(saved.badges) ? saved.badges : [...DEFAULT_CONTACT.badges],
      };
    } catch {
      return { ...DEFAULT_CONTACT, badges: [...DEFAULT_CONTACT.badges] };
    }
  }

  async updateContact(dto: any) {
    const current = await this.getContact();
    const next: any = { ...current };
    const fields = ['headline', 'description', 'email', 'phone', 'address', 'whatsapp', 'formTitle', 'formDescription'];
    for (const key of fields) {
      if (dto[key] !== undefined && dto[key] !== null) next[key] = String(dto[key]);
    }
    if (dto.visible !== undefined) next.visible = dto.visible === true || dto.visible === 'true' || dto.visible === 1 || dto.visible === '1';
    if (dto.badges !== undefined) {
      next.badges = Array.isArray(dto.badges)
        ? dto.badges.map((b: any) => String(b)).filter((b: string) => b.trim())
        : String(dto.badges || '').split('\n').map((b: string) => b.trim()).filter(Boolean);
    }
    await this.prisma.siteSetting.upsert({
      where: { key: CONTACT_KEY },
      create: { key: CONTACT_KEY, value: JSON.stringify(next) },
      update: { value: JSON.stringify(next) },
    });
    return next;
  }
}
