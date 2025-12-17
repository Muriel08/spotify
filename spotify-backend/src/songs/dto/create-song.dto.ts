import {
  IsString,
  IsNumber,
  IsOptional,
  IsEmail,
} from 'class-validator';

export class CreateSongDto {
  @IsString()
  title: string;

  @IsString()
  artist: string;

  @IsOptional()
  @IsString()
  album?: string;

  @IsOptional()
  @IsNumber()
  year?: number;

  @IsNumber()
  duration: number;

  @IsOptional()
  description?: string;

  @IsOptional()
  releaseDate?: Date;

  @IsOptional()
  releaseTime?: string;

  @IsOptional()
  @IsEmail()
  contactEmail?: string;
}
