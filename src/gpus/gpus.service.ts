import { Injectable } from '@nestjs/common';
import { CreateGpusDto } from './dto/create-gpus.dto';
import { UpdateGpusDto } from './dto/update-gpus.dto';
import { PrismaClient } from 'generated/prisma';

@Injectable()
export class GpusService {
  private prisma = new PrismaClient()

  async create(createGpusDto: CreateGpusDto) {
    return this.prisma.gpu.create({data:createGpusDto})
  }

  async findAll() {
    return this.prisma.gpu.findMany();
  }

  async findOne(id: string) {
    return this.prisma.gpu.findUnique({where: {id}})
  }

  async update(id: string, updateGpusDto: UpdateGpusDto) {
    try {
      return await this.prisma.gpu.update({where:{id}, data: updateGpusDto})
    } catch {
      return null;
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.gpu.delete({where: {id}})
    } catch {
      return null;
    }
  }
}
