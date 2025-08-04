import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { GpusService } from './gpus.service';
import { CreateGpusDto } from './dto/create-gpus.dto';
import { UpdateGpusDto } from './dto/update-gpus.dto';

@Controller('gpus')
export class GpusController {
  constructor(private readonly gpusService: GpusService) {}

  @Post()
  create(@Body() createGpusDto: CreateGpusDto) {
    return this.gpusService.create(createGpusDto);
  }

  @Get()
  findAll() {
    return this.gpusService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.gpusService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGpusDto: UpdateGpusDto) {
    return this.gpusService.update(id, updateGpusDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.gpusService.remove(id);
  }
}
