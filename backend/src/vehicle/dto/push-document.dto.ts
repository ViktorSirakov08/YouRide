import { Type } from 'class-transformer';
import { ArrayUnique, IsArray, IsBoolean, IsDate, IsDateString, IsDefined, IsEnum, IsInt, IsOptional, IsString, IsUUID, Min, ValidateNested } from 'class-validator';
import { DocumentType } from '../enum/enums.js';
import { PushBaseDto } from './push.dto.js';

export class DocumentDataDto {
  @IsEnum(DocumentType) type!: DocumentType;
  @IsOptional() @IsUUID() vehicleId?: string | null;
  @IsOptional() @IsUUID() agencyId?: string | null;
  @IsOptional() @IsString() issuer?: string | null;
  @IsOptional() @IsString() title?: string | null;
  @IsOptional() @IsDateString() validFrom?: string | null;
  @IsDateString() validUntil!: string;
  @IsBoolean() remindersEnabled!: boolean;
  @IsArray() @ArrayUnique() @IsInt({ each: true }) @Min(0, { each: true }) remindDays!: number[];
  @IsOptional() @Type(() => Date) @IsDate() acknowledgedAt?: Date | null;
  @IsOptional() @IsString() notes?: string | null;
  @IsOptional() @Type(() => Date) @IsDate() deletedAt?: Date | null;
}

export class PushDocumentDto extends PushBaseDto {
  @IsDefined() @ValidateNested() @Type(() => DocumentDataDto)
  data!: DocumentDataDto;
}