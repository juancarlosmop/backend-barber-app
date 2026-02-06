import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { CreateProviderDto } from './dto/create-provider.dto';
import { UpdateProviderDto } from './dto/update-provider.dto';

@Injectable()
export class ProvidersService {
  constructor(private readonly prisma: PrismaService) {}

  private toResponseDto(provider: any) {
    return {
      id: provider.id,
      userId: provider.user_id,
      name: provider.name,
      locationId: provider.location_id,
      photo: provider.photo,
      serviceIds: provider.provider_services
        ? provider.provider_services.map((ps: any) => ps.service_id)
        : [],
      active: provider.active,
      specialty: provider.specialty,
    };
  }

  private readonly includeServices = {
    provider_services: {
      select: { service_id: true },
    },
  };

  async findAll() {
    try {
      const providers = await this.prisma.providers.findMany({
        include: this.includeServices,
      });
      return providers.map((p) => this.toResponseDto(p));
    } catch (error) {
      throw new InternalServerErrorException('Error fetching providers');
    }
  }

  async findOne(id: number) {
    const provider = await this.prisma.providers.findUnique({
      where: { id },
      include: this.includeServices,
    });
    if (!provider) {
      throw new NotFoundException(`Provider with ID ${id} not found`);
    }
    return this.toResponseDto(provider);
  }

  async create(createProviderDto: CreateProviderDto) {
    try {
      const provider = await this.prisma.providers.create({
        data: createProviderDto as Prisma.providersUncheckedCreateInput,
        include: this.includeServices,
      });
      return this.toResponseDto(provider);
    } catch (error) {
      throw new InternalServerErrorException('Error creating provider');
    }
  }

  async update(id: number, updateProviderDto: UpdateProviderDto) {
    await this.findOne(id);
    try {
      const provider = await this.prisma.providers.update({
        where: { id },
        data: updateProviderDto as Prisma.providersUncheckedUpdateInput,
        include: this.includeServices,
      });
      return this.toResponseDto(provider);
    } catch (error) {
      throw new InternalServerErrorException('Error updating provider');
    }
  }

  async remove(id: number) {
    await this.findOne(id);
    try {
      const provider = await this.prisma.providers.delete({
        where: { id },
        include: this.includeServices,
      });
      return this.toResponseDto(provider);
    } catch (error) {
      throw new InternalServerErrorException('Error deleting provider');
    }
  }
}
