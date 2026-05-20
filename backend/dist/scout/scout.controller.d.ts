import { CreateScoutDto } from './dto/create-scout.dto';
import { RejectScoutDto } from './dto/reject-scout.dto';
import { UpdateScoutDto } from './dto/update-scout.dto';
import { ScoutService } from './scout.service';
export declare class ScoutController {
    private readonly scoutService;
    constructor(scoutService: ScoutService);
    create(createScoutDto: CreateScoutDto): Promise<import("./scout.service").Scout>;
    findAll(status?: string): import("./scout.service").Scout[];
    update(id: string, updateScoutDto: UpdateScoutDto): import("./scout.service").Scout;
    submitToSales(id: string): import("./scout.service").Scout;
    approveBySales(id: string, approverName: string): import("./scout.service").Scout;
    approveByAdmin(id: string, approverName: string): import("./scout.service").Scout;
    rejectBySales(id: string, rejectScoutDto: RejectScoutDto): import("./scout.service").Scout;
    rejectByAdmin(id: string, rejectScoutDto: RejectScoutDto): import("./scout.service").Scout;
}
