import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PsusService } from './psus.service';
import { CreatePsusDto } from './dto/create-psus.dto';
import { UpdatePsusDto } from './dto/update-psus.dto';

@Controller('psus')
export class PsusController {
  constructor(private readonly psusService: PsusService) {}

  @Post()
  create(@Body() createPsusDto: CreatePsusDto) {
    return this.psusService.create(createPsusDto);
  }

  @Get()
  findAll() {
    return this.psusService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.psusService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePsusDto: UpdatePsusDto) {
    return this.psusService.update(id, updatePsusDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.psusService.remove(id);
  }
}
