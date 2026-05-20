import { AiGenerationService } from '../ai/ai-generation.service';
import { CreateScoutDto } from './dto/create-scout.dto';
import { RejectScoutDto } from './dto/reject-scout.dto';
import { UpdateScoutDto } from './dto/update-scout.dto';
export interface Scout {
    id: string;
    jobDraft: string;
    conditions: string;
    currentText: string;
    approvedText: string | null;
    status: 'DRAFT' | 'PENDING_SALES' | 'PENDING_ADMIN' | 'REJECTED' | 'APPROVED';
    salesApprover?: string;
    salesApprovedAt?: Date;
    adminApprover?: string;
    adminApprovedAt?: Date;
    rejectComment?: string;
    updatedAt: Date;
}
export declare class ScoutService {
    private readonly aiService;
    private scouts;
    constructor(aiService: AiGenerationService);
    create(createScoutDto: CreateScoutDto): Promise<Scout>;
    findAll(status?: string): Scout[];
    update(id: string, updateScoutDto: UpdateScoutDto): Scout;
    submitToSales(id: string): Scout;
    approveBySales(id: string, approverName: string): Scout;
    approveByAdmin(id: string, approverName: string): Scout;
    reject(id: string, rejectScoutDto: RejectScoutDto, role: '営業' | '管理者'): Scout;
}
