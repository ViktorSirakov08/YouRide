import { IsInt, IsUUID, Min } from 'class-validator';

export class PushBaseDto {
  @IsUUID() id!: string;
  @IsUUID() opId!: string;
  @IsInt() @Min(0) baseVersion!: number;
}

export type PushDto = PushBaseDto & {
  data: { vehicleId?: string | null; deletedAt?: Date | null };
};