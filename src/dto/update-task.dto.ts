import { IsString, IsInt, IsBoolean, IsOptional } from 'class-validator';

export class UpdateTaskDto {

  @IsString()
  title!: string;

  @IsString()
  @IsOptional()
  description!: string;
}
