import { BadRequestException, Injectable } from '@nestjs/common';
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

@Injectable()
export class ScoutService {
  private scouts: Scout[] = [];

  constructor(private readonly aiService: AiGenerationService) {}

  async create(createScoutDto: CreateScoutDto): Promise<Scout> {
    const { jobDraft, conditions } = createScoutDto;
    const generatedText = await this.aiService.generateScoutText(jobDraft, conditions);
    const newScout: Scout = {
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

  findAll(status?: string): Scout[] {
    if (status) {
      return this.scouts.filter(scout => scout.status === status);
    }
    return [...this.scouts].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  update(id: string, updateScoutDto: UpdateScoutDto): Scout {
    const scout = this.scouts.find(s => s.id === id);
    if (!scout) throw new BadRequestException('該当するスカウト文が見つかりません');
    scout.currentText = updateScoutDto.currentText;
    if (scout.status === 'APPROVED') {
      scout.status = 'DRAFT';
    }
    scout.updatedAt = new Date();
    return scout;
  }

  submitToSales(id: string): Scout {
    const scout = this.scouts.find(s => s.id === id);
    if (!scout) throw new BadRequestException('データが見つかりません');
    scout.status = 'PENDING_SALES';
    scout.updatedAt = new Date();
    return scout;
  }

  approveBySales(id: string, approverName: string): Scout {
    const scout = this.scouts.find(s => s.id === id);
    if (!scout) throw new BadRequestException('データが見つかりません');
    scout.status = 'PENDING_ADMIN';
    scout.salesApprover = approverName || '営業担当者';
    scout.salesApprovedAt = new Date();
    scout.updatedAt = new Date();
    return scout;
  }

  approveByAdmin(id: string, approverName: string): Scout {
    const scout = this.scouts.find(s => s.id === id);
    if (!scout) throw new BadRequestException('データが見つかりません');
    scout.status = 'APPROVED';
    scout.adminApprover = approverName || '総括管理者';
    scout.adminApprovedAt = new Date();
    scout.approvedText = scout.currentText;
    scout.updatedAt = new Date();
    return scout;
  }

  reject(id: string, rejectScoutDto: RejectScoutDto, role: '営業' | '管理者'): Scout {
    const { rejectComment } = rejectScoutDto;
    if (!rejectComment || rejectComment.trim() === '') {
      throw new BadRequestException('差戻し理由のコメントは必須です');
    }
    const scout = this.scouts.find(s => s.id === id);
    if (!scout) throw new BadRequestException('データが見つかりません');
    scout.status = 'REJECTED';
    scout.rejectComment = `[${role}差戻し] ${rejectComment}`;
    scout.updatedAt = new Date();
    return scout;
  }
}