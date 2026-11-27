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
exports.CustomerStoriesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const VISIBILITY_KEY = 'customer_stories_visible';
function parseArray(value) {
    if (Array.isArray(value))
        return value;
    if (!value)
        return [];
    try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
    }
    catch {
        return [];
    }
}
function slugify(value) {
    return String(value || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 80) || `story-${Date.now()}`;
}
let CustomerStoriesService = class CustomerStoriesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    serialize(story) {
        return {
            ...story,
            metrics: parseArray(story.metrics),
            solution: parseArray(story.solution),
            result: parseArray(story.result),
        };
    }
    async getVisibleSetting() {
        const setting = await this.prisma.siteSetting.findUnique({ where: { key: VISIBILITY_KEY } });
        if (!setting)
            return true;
        return String(setting.value).toLowerCase() !== 'false' && String(setting.value) !== '0';
    }
    async setVisibleSetting(visible) {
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
        if (!visible)
            return { visible: false, stories: [] };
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
    normalize(dto, partial = false) {
        const data = {};
        const stringFields = ['name', 'role', 'org', 'location', 'sector', 'headline', 'quote', 'problem', 'videoUrl'];
        for (const key of stringFields) {
            if (dto[key] !== undefined && dto[key] !== null)
                data[key] = String(dto[key]);
        }
        if (dto.slug !== undefined && dto.slug !== null && String(dto.slug).trim())
            data.slug = slugify(dto.slug);
        if (dto.isVisible !== undefined)
            data.isVisible = dto.isVisible === true || dto.isVisible === 'true' || dto.isVisible === 1 || dto.isVisible === '1';
        if (dto.sortOrder !== undefined)
            data.sortOrder = parseInt(String(dto.sortOrder), 10) || 0;
        for (const key of ['metrics', 'solution', 'result']) {
            if (dto[key] !== undefined)
                data[key] = JSON.stringify(parseArray(dto[key]));
        }
        if (!partial) {
            if (!data.name)
                throw new common_1.ConflictException('name required');
            if (!data.headline)
                throw new common_1.ConflictException('headline required');
            if (!data.quote)
                throw new common_1.ConflictException('quote required');
            if (!data.slug)
                data.slug = slugify(`${data.org || ''}-${data.name || ''}`);
            if (data.videoUrl === '')
                data.videoUrl = null;
        }
        return data;
    }
    async create(dto) {
        const data = this.normalize(dto);
        try {
            const story = await this.prisma.customerStory.create({ data });
            return this.serialize(story);
        }
        catch (e) {
            if (String(e?.message || '').includes('Unique'))
                throw new common_1.ConflictException('A story with that slug already exists');
            throw e;
        }
    }
    async update(id, dto) {
        const existing = await this.prisma.customerStory.findUnique({ where: { id } });
        if (!existing)
            throw new common_1.NotFoundException('Customer story not found');
        const data = this.normalize(dto, true);
        if (data.slug && data.slug !== existing.slug) {
            const clash = await this.prisma.customerStory.findUnique({ where: { slug: data.slug } });
            if (clash)
                throw new common_1.ConflictException('A story with that slug already exists');
        }
        const story = await this.prisma.customerStory.update({ where: { id }, data });
        return this.serialize(story);
    }
    async remove(id) {
        const existing = await this.prisma.customerStory.findUnique({ where: { id } });
        if (!existing)
            throw new common_1.NotFoundException('Customer story not found');
        await this.prisma.customerStory.delete({ where: { id } });
        return { deleted: true, id };
    }
};
exports.CustomerStoriesService = CustomerStoriesService;
exports.CustomerStoriesService = CustomerStoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CustomerStoriesService);
