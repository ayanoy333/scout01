"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiGenerationService = void 0;
const common_1 = require("@nestjs/common");
let AiGenerationService = class AiGenerationService {
    async generateScoutText(jobDraft, conditions) {
        const formattedText = `【IT人材限定スカウト】

拝見した求人ドラフト「${jobDraft}」の内容に大変魅力を感じ、ご連絡いたしました。
特に、今回ご提示いただいた条件「${conditions}」は、弊社の注力分野と強くマッチしております。

まずは選考という形ではなく、カジュアルにお互いの方向性についてお話しする機会をいただけますと幸いです。
ご返信を心よりお待ちしております。`;
        return formattedText;
    }
};
exports.AiGenerationService = AiGenerationService;
exports.AiGenerationService = AiGenerationService = __decorate([
    (0, common_1.Injectable)()
], AiGenerationService);
//# sourceMappingURL=ai-generation.service.js.map