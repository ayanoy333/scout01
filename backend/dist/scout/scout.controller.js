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
exports.ScoutController = void 0;
const common_1 = require("@nestjs/common");
const create_scout_dto_1 = require("./dto/create-scout.dto");
const reject_scout_dto_1 = require("./dto/reject-scout.dto");
const update_scout_dto_1 = require("./dto/update-scout.dto");
const scout_service_1 = require("./scout.service");
let ScoutController = class ScoutController {
    constructor(scoutService) {
        this.scoutService = scoutService;
    }
    create(createScoutDto) {
        return this.scoutService.create(createScoutDto);
    }
    findAll(status) {
        return this.scoutService.findAll(status);
    }
    update(id, updateScoutDto) {
        return this.scoutService.update(id, updateScoutDto);
    }
    submitToSales(id) {
        return this.scoutService.submitToSales(id);
    }
    approveBySales(id, approverName) {
        return this.scoutService.approveBySales(id, approverName);
    }
    approveByAdmin(id, approverName) {
        return this.scoutService.approveByAdmin(id, approverName);
    }
    rejectBySales(id, rejectScoutDto) {
        return this.scoutService.reject(id, rejectScoutDto, '営業');
    }
    rejectByAdmin(id, rejectScoutDto) {
        return this.scoutService.reject(id, rejectScoutDto, '管理者');
    }
};
exports.ScoutController = ScoutController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_scout_dto_1.CreateScoutDto]),
    __metadata("design:returntype", void 0)
], ScoutController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ScoutController.prototype, "findAll", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_scout_dto_1.UpdateScoutDto]),
    __metadata("design:returntype", void 0)
], ScoutController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/submit-sales'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ScoutController.prototype, "submitToSales", null);
__decorate([
    (0, common_1.Post)(':id/approve-sales'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('approverName')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ScoutController.prototype, "approveBySales", null);
__decorate([
    (0, common_1.Post)(':id/approve-admin'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('approverName')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ScoutController.prototype, "approveByAdmin", null);
__decorate([
    (0, common_1.Post)(':id/reject-sales'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, reject_scout_dto_1.RejectScoutDto]),
    __metadata("design:returntype", void 0)
], ScoutController.prototype, "rejectBySales", null);
__decorate([
    (0, common_1.Post)(':id/reject-admin'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, reject_scout_dto_1.RejectScoutDto]),
    __metadata("design:returntype", void 0)
], ScoutController.prototype, "rejectByAdmin", null);
exports.ScoutController = ScoutController = __decorate([
    (0, common_1.Controller)('api/scouts'),
    __metadata("design:paramtypes", [scout_service_1.ScoutService])
], ScoutController);
//# sourceMappingURL=scout.controller.js.map