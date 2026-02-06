import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsInt,
  IsBoolean,
  IsIn,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProviderDto {
  @ApiProperty({ description: 'Nombre del proveedor' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ description: 'ID del usuario asociado' })
  @IsOptional()
  @IsInt()
  user_id?: number;

  @ApiPropertyOptional({ description: 'Primer nombre' })
  @IsOptional()
  @IsString()
  first_name?: string;

  @ApiPropertyOptional({ description: 'Apellido' })
  @IsOptional()
  @IsString()
  last_name?: string;

  @ApiPropertyOptional({ description: 'Teléfono' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional({ description: 'Género (M, F, OTRO)', enum: ['M', 'F', 'OTRO'] })
  @IsOptional()
  @IsIn(['M', 'F', 'OTRO'])
  gender?: string;

  @ApiPropertyOptional({ description: 'ID de la ubicación' })
  @IsOptional()
  @IsInt()
  location_id?: number;

  @ApiPropertyOptional({ description: 'URL de la foto' })
  @IsOptional()
  @IsString()
  photo?: string;

  @ApiPropertyOptional({ description: 'Activo', default: true })
  @IsOptional()
  @IsBoolean()
  active?: boolean;

  @ApiPropertyOptional({ description: 'Especialidad' })
  @IsOptional()
  @IsString()
  specialty?: string;
}
