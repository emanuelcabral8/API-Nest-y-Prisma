import { Injectable } from '@nestjs/common';
import { CreatePsusDto } from './dto/create-psus.dto';
import { UpdatePsusDto } from './dto/update-psus.dto';
import { PrismaClient } from 'generated/prisma';

@Injectable()
export class PsusService {
  private prisma = new PrismaClient();

async create(createPsusDto: CreatePsusDto) {
  return this.prisma.psu.create({
    data: createPsusDto});
}
  async findAll() {
    return this.prisma.psu.findMany();
  }

  async findOne(id: string) {
    return this.prisma.psu.findUnique({where:{id}});
  }

  async update(id: string, updatePsusDto: UpdatePsusDto) {
    try {
      return await this.prisma.psu.update({
        where: { id },
        data: updatePsusDto,
      });
    } catch {
      return null;
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.psu.delete({ where: { id } });
    } catch {
      return null;
    }
  }
}
