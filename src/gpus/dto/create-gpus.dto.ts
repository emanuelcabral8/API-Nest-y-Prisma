import {
  IsInt,
  IsNumber,
  IsString,
  IsNotEmpty,
  IsPositive,
  IsEnum,
} from 'class-validator';

enum Brand {
  AMD = 'AMD',
  Intel = 'Intel',
  NVIDIA = 'NVIDIA',
}

export class CreateGpusDto {
  @IsNotEmpty({ message: 'El modelo es obligatorio' })
  @IsString({ message: 'El modelo no es un texto' })
  model: string;

  @IsNotEmpty({ message: 'La marca es obligatoria' })
  @IsEnum(Brand, { message: 'La marca debe ser AMD, Intel o NVIDIA' })
  @IsString({ message: 'El modelo no es un texto' })
  brand: Brand;

  @IsNotEmpty({ message: 'La ram es obligatoria' })
  @IsInt({ message: 'La ram no es un número entero' })
  @IsPositive({ message: 'La ram debe ser positiva y mayor a 0' })
  ram: number;

  @IsNotEmpty({ message: 'Los teraflops son obligatorios' })
  @IsNumber({}, { message: 'Los teraflops deben ser un número' })
  @IsPositive({ message: 'Los teraflops deben ser positivos y mayores a 0' })
  teraflops: number;

  @IsNotEmpty({ message: 'El precio es obligatorio' })
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @IsPositive({ message: 'El precio debe ser positivo y mayor a 0' })
  price: number;
}
