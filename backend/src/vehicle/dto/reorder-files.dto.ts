import { ArrayNotEmpty, ArrayUnique, IsUUID } from 'class-validator';

export class ReorderFilesDto {
  @ArrayNotEmpty() @ArrayUnique() @IsUUID('all', { each: true })
  ids!: string[];
}