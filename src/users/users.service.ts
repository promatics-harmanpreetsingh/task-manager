import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

// @Injectable()

export class UsersService {
  constructor(private prismaService: PrismaService) {}

  async findAll(): Promise<{
    id: number;
    name: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
}[]> {
    return await this.prismaService.user.findMany();
  }
}
