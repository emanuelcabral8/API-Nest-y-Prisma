import { PartialType } from '@nestjs/mapped-types';
import { CreatePsusDto } from './create-psus.dto';

export class UpdatePsusDto extends PartialType(CreatePsusDto) {}
