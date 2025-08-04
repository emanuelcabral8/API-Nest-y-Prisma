import { PartialType } from '@nestjs/mapped-types';
import { CreateGpusDto } from './create-gpus.dto';

export class UpdateGpusDto extends PartialType(CreateGpusDto) {}
