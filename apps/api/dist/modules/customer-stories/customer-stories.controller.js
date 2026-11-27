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
exports.CustomerStoriesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const rbac_guard_1 = require("../../common/guards/rbac.guard");
const customer_stories_service_1 = require("./customer-stories.service");
let CustomerStoriesController = class CustomerStoriesController {
    svc;
    constructor(svc) {
        this.svc = svc;
    }
    publicList() {
        return this.svc.publicList();
    }
    adminList() {
        return this.svc.adminList();
    }
    setVisibility(dto) {
        return this.svc.setVisibleSetting(dto.visible === true || dto.visible === 'true' || dto.visible === 1 || dto.visible === '1');
    }
    create(dto) {
        return this.svc.create(dto);
    }
    update(id, dto) {
        return this.svc.update(id, dto);
    }
    remove(id) {
        return this.svc.remove(id);
    }
};
exports.CustomerStoriesController = CustomerStoriesController;
__decorate([
    (0, common_1.Get)('public'),
    (0, jwt_auth_guard_1.Public)(),
    (0, swagger_1.ApiOperation)({ summary: 'Public customer stories that are currently visible' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CustomerStoriesController.prototype, "publicList", null);
__decorate([
    (0, common_1.Get)(),
    (0, rbac_guard_1.Roles)('super_admin'),
    (0, rbac_guard_1.PlatformOnly)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CustomerStoriesController.prototype, "adminList", null);
__decorate([
    (0, common_1.Patch)('settings/visibility'),
    (0, rbac_guard_1.Roles)('super_admin'),
    (0, rbac_guard_1.PlatformOnly)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CustomerStoriesController.prototype, "setVisibility", null);
__decorate([
    (0, common_1.Post)(),
    (0, rbac_guard_1.Roles)('super_admin'),
    (0, rbac_guard_1.PlatformOnly)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CustomerStoriesController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, rbac_guard_1.Roles)('super_admin'),
    (0, rbac_guard_1.PlatformOnly)(),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], CustomerStoriesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, rbac_guard_1.Roles)('super_admin'),
    (0, rbac_guard_1.PlatformOnly)(),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CustomerStoriesController.prototype, "remove", null);
exports.CustomerStoriesController = CustomerStoriesController = __decorate([
    (0, swagger_1.ApiTags)('customer-stories'),
    (0, common_1.Controller)('customer-stories'),
    __metadata("design:paramtypes", [customer_stories_service_1.CustomerStoriesService])
], CustomerStoriesController);
