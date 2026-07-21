import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { User,Task } from "../generated/prisma/client";

@Injectable()
export class UserService{
    constructor(private prismaService:PrismaService){}

    async findAll(){
        return await this.prismaService.user.findMany();
    }
}