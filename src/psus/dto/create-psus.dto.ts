import {
  IsInt,
  IsNumber,
  IsString,
  IsNotEmpty,
  IsPositive,
  IsEnum,
  IsBoolean,
} from 'class-validator';
enum Format {
  E_ATX = 'E-ATX',
  ATX = 'ATX',
  MINI_ATX = 'Mini ATX',
  MICRO_ATX = 'Micro ATX',
}

enum Certification {
  NO_CERTIFICATION = 'No certification',
  WHITE = '80 Plus White',
  BRONZE = '80 Plus Bronze',
  SILVER = '80 Plus Silver',
  GOLD = '80 Plus Gold',
  PLATINUM = '80 Plus Platinum',
  TITANIUM = '80 Plus Titanium',
}
export class CreatePsusDto {

  @IsNotEmpty({ message: 'El modelo es obligatorio' })
  @IsString({ message: 'El modelo no es un texto' })
  model: string;

  @IsNotEmpty({ message: 'La marca es obligatoria' })
  @IsString({ message: 'El modelo no es un texto' })
  brand: string;

  @IsNotEmpty({ message: 'Los watts son obligatorios' })
  @IsInt({ message: 'Los watts no son un número entero' })
  @IsPositive({ message: 'Los watts deben ser un número positivo y mayor a 0' })
  watts: number;

  @IsNotEmpty({ message: 'El formato es obligatorio' })
  @IsEnum(Format, {
    message: 'El formato debe ser E-ATX, ATX, Mini ATX o Micro ATX',
  })
  @IsString({ message: 'El formato debe ser un texto' })
  format: Format;

  @IsNotEmpty({ message: 'La certificación es obligatoria' })
  @IsEnum(Certification, {
    message:
      'La certificación debe ser No certification, 80 Plus White, 80 Plus Bronze, 80 Plus Silver, 80 Plus Gold, 80 Plus Platinum, 80 Plus Titanium',
  })
  @IsString({ message: 'La certificación debe ser un texto' })
  certification: Certification;

  @IsNotEmpty({ message: 'El campo modularidad es obligatorio' })
  @IsBoolean({ message: 'La modularidad debe ser true o false' })
  modularity: boolean;

  @IsNotEmpty({ message: 'El precio es obligatorio' })
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @IsPositive({ message: 'El precio debe ser positivo y mayor a 0' })
  price: number;
}
