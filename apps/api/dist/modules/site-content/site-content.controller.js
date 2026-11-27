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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SiteContentController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const rbac_guard_1 = require("../../common/guards/rbac.guard");
const site_content_service_1 = require("./site-content.service");
let SiteContentController = class SiteContentController {
    svc;
    constructor(svc) {
        this.svc = svc;
    }
    publicContact() {
        return this.svc.getContact();
    }
    adminContact() {
        return this.svc.getContact();
    }
    updateContact(dto) {
        return this.svc.updateContact(dto);
    }
};
exports.SiteContentController = SiteContentController;
__decorate([
    (0, common_1.Get)('contact/public'),
    (0, jwt_auth_guard_1.Public)(),
    (0, swagger_1.ApiOperation)({ summary: 'Public Talk to us section content' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SiteContentController.prototype, "publicContact", null);
__decorate([
    (0, common_1.Get)('contact'),
    (0, rbac_guard_1.Roles)('super_admin'),
    (0, rbac_guard_1.PlatformOnly)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SiteContentController.prototype, "adminContact", null);
__decorate([
    (0, common_1.Patch)('contact'),
    (0, rbac_guard_1.Roles)('super_admin'),
    (0, rbac_guard_1.PlatformOnly)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SiteContentController.prototype, "updateContact", null);
exports.SiteContentController = SiteContentController = __decorate([
    (0, swagger_1.ApiTags)('site-content'),
    (0, common_1.Controller)('site-content'),
    __metadata("design:paramtypes", [site_content_service_1.SiteContentService])
], SiteContentController);
