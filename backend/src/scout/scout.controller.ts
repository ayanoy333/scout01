import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { CreateScoutDto } from './dto/create-scout.dto';
import { RejectScoutDto } from './dto/reject-scout.dto';
import { UpdateScoutDto } from './dto/update-scout.dto';
import { ScoutService } from './scout.service';

@Controller('api/scouts')
export class ScoutController {
  constructor(private readonly scoutService: ScoutService) {}

  // 1. 求人ドラフト登録＆疑似AI生成
  @Post()
  create(@Body() createScoutDto: CreateScoutDto) {
    return this.scoutService.create(createScoutDto);
  }

  // 2. スカウト文一覧取得（ステータス絞り込み機能付き）
  @Get()
  findAll(@Query('status') status?: string) {
    return this.scoutService.findAll(status);
  }

  // 3. スカウト文の編集・更新
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateScoutDto: UpdateScoutDto) {
    return this.scoutService.update(id, updateScoutDto);
  }

  // 4. 営業承認の申請
  @Patch(':id/submit-sales')
  submitToSales(@Param('id') id: string) {
    return this.scoutService.submitToSales(id);
  }

  // 5. 営業承認
  @Post(':id/approve-sales')
  approveBySales(@Param('id') id: string, @Body('approverName') approverName: string) {
    return this.scoutService.approveBySales(id, approverName);
  }

  // 6. 管理者承認（最終承認・利用可能化）
  @Post(':id/approve-admin')
  approveByAdmin(@Param('id') id: string, @Body('approverName') approverName: string) {
    return this.scoutService.approveByAdmin(id, approverName);
  }

  // 7. 営業による差戻し（コメント必須）
  @Post(':id/reject-sales')
  rejectBySales(@Param('id') id: string, @Body() rejectScoutDto: RejectScoutDto) {
    return this.scoutService.reject(id, rejectScoutDto, '営業');
  }

  // 8. 管理者による差戻し（コメント必須）
  @Post(':id/reject-admin')
  rejectByAdmin(@Param('id') id: string, @Body() rejectScoutDto: RejectScoutDto) {
    return this.scoutService.reject(id, rejectScoutDto, '管理者');
  }
}