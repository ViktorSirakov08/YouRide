import { Type } from 'class-transformer';
import { IsDate, IsDefined, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Max, Min, ValidateNested } from 'class-validator';
import { FuelType, VehicleType } from '../enum/enums.js';
import { PushBaseDto } from './push.dto.js';

export class VehicleDataDto {
  @IsEnum(VehicleType) type!: VehicleType;
  @IsString() @IsNotEmpty() make!: string;
  @IsString() @IsNotEmpty() model!: string;
  @IsInt() @Min(1900) @Max(2100) year!: number;
  @IsString() @IsNotEmpty() licensePlate!: string;
  @IsEnum(FuelType) fuelType!: FuelType;
  @IsOptional() @Type(() => Date) @IsDate() deletedAt?: Date | null;
}

export class PushVehicleDto extends PushBaseDto {
  @IsDefined() @ValidateNested() @Type(() => VehicleDataDto)
  data!: VehicleDataDto;
}