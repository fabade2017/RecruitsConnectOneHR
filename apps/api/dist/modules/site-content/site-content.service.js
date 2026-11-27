"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SiteContentService = exports.DEFAULT_CONTACT = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
exports.DEFAULT_CONTACT = {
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
let SiteContentService = class SiteContentService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getContact() {
        const setting = await this.prisma.siteSetting.findUnique({ where: { key: CONTACT_KEY } });
        if (!setting)
            return { ...exports.DEFAULT_CONTACT, badges: [...exports.DEFAULT_CONTACT.badges] };
        try {
            const saved = JSON.parse(setting.value);
            return {
                ...exports.DEFAULT_CONTACT,
                ...saved,
                badges: Array.isArray(saved.badges) ? saved.badges : [...exports.DEFAULT_CONTACT.badges],
            };
        }
        catch {
            return { ...exports.DEFAULT_CONTACT, badges: [...exports.DEFAULT_CONTACT.badges] };
        }
    }
    async updateContact(dto) {
        const current = await this.getContact();
        const next = { ...current };
        const fields = ['headline', 'description', 'email', 'phone', 'address', 'whatsapp', 'formTitle', 'formDescription'];
        for (const key of fields) {
            if (dto[key] !== undefined && dto[key] !== null)
                next[key] = String(dto[key]);
        }
        if (dto.visible !== undefined)
            next.visible = dto.visible === true || dto.visible === 'true' || dto.visible === 1 || dto.visible === '1';
        if (dto.badges !== undefined) {
            next.badges = Array.isArray(dto.badges)
                ? dto.badges.map((b) => String(b)).filter((b) => b.trim())
                : String(dto.badges || '').split('\n').map((b) => b.trim()).filter(Boolean);
        }
        await this.prisma.siteSetting.upsert({
            where: { key: CONTACT_KEY },
            create: { key: CONTACT_KEY, value: JSON.stringify(next) },
            update: { value: JSON.stringify(next) },
        });
        return next;
    }
};
exports.SiteContentService = SiteContentService;
exports.SiteContentService = SiteContentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SiteContentService);
