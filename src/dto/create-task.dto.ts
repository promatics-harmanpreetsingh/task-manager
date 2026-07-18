import { IsString, IsInt, IsBoolean, IsOptional } from 'class-validator';

export class CreateTaskDto {

  @IsString()
  title!: string;

  @IsString()
  @IsOptional()
  description!: string;
}
