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
exports.ScoutService = void 0;
const common_1 = require("@nestjs/common");
const ai_generation_service_1 = require("../ai/ai-generation.service");
let ScoutService = class ScoutService {
    constructor(aiService) {
        this.aiService = aiService;
        this.scouts = [];
    }
    async create(createScoutDto) {
        const { jobDraft, conditions } = createScoutDto;
        const generatedText = await this.aiService.generateScoutText(jobDraft, conditions);
        const newScout = {
            id: Math.random().toString(36).substring(2, 7).toUpperCase(),
            jobDraft,
            conditions,
            currentText: generatedText,
            approvedText: null,
            status: 'DRAFT',
            updatedAt: new Date(),
        };
        this.scouts.push(newScout);
        return newScout;
    }
    findAll(status) {
        if (status) {
            return this.scouts.filter(scout => scout.status === status);
        }
        return [...this.scouts].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
    }
    update(id, updateScoutDto) {
        const scout = this.scouts.find(s => s.id === id);
        if (!scout)
            throw new common_1.BadRequestException('該当するスカウト文が見つかりません');
        scout.currentText = updateScoutDto.currentText;
        if (scout.status === 'APPROVED') {
            scout.status = 'DRAFT';
        }
        scout.updatedAt = new Date();
        return scout;
    }
    submitToSales(id) {
        const scout = this.scouts.find(s => s.id === id);
        if (!scout)
            throw new common_1.BadRequestException('データが見つかりません');
        scout.status = 'PENDING_SALES';
        scout.updatedAt = new Date();
        return scout;
    }
    approveBySales(id, approverName) {
        const scout = this.scouts.find(s => s.id === id);
        if (!scout)
            throw new common_1.BadRequestException('データが見つかりません');
        scout.status = 'PENDING_ADMIN';
        scout.salesApprover = approverName || '営業担当者';
        scout.salesApprovedAt = new Date();
        scout.updatedAt = new Date();
        return scout;
    }
    approveByAdmin(id, approverName) {
        const scout = this.scouts.find(s => s.id === id);
        if (!scout)
            throw new common_1.BadRequestException('データが見つかりません');
        scout.status = 'APPROVED';
        scout.adminApprover = approverName || '総括管理者';
        scout.adminApprovedAt = new Date();
        scout.approvedText = scout.currentText;
        scout.updatedAt = new Date();
        return scout;
    }
    reject(id, rejectScoutDto, role) {
        const { rejectComment } = rejectScoutDto;
        if (!rejectComment || rejectComment.trim() === '') {
            throw new common_1.BadRequestException('差戻し理由のコメントは必須です');
        }
        const scout = this.scouts.find(s => s.id === id);
        if (!scout)
            throw new common_1.BadRequestException('データが見つかりません');
        scout.status = 'REJECTED';
        scout.rejectComment = `[${role}差戻し] ${rejectComment}`;
        scout.updatedAt = new Date();
        return scout;
    }
};
exports.ScoutService = ScoutService;
exports.ScoutService = ScoutService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ai_generation_service_1.AiGenerationService])
], ScoutService);
//# sourceMappingURL=scout.service.js.map