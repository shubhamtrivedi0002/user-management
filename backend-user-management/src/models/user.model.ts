import prisma from "../lib/prisma";

export interface CreateUserData {
  name: string;
  email: string;
  role: string;
}

export interface UpdateUserData {
  name: string;
  email: string;
  role: string;
}

export interface UserQueryParams {
  search: string;
  page: number;
  limit: number;
}

export class UserModel {
  static async findAll({ search, page, limit }: UserQueryParams) {
    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" as const } },
            { email: { contains: search, mode: "insensitive" as const } },
            { role: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : {};

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.user.count({ where }),
    ]);

    return {
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  static async findById(id: number) {
    return prisma.user.findUnique({ where: { id } });
  }

  static async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  }

  static async findByEmailExcluding(email: string, excludeId: number) {
    return prisma.user.findFirst({
      where: { email, NOT: { id: excludeId } },
    });
  }

  static async create(data: CreateUserData) {
    return prisma.user.create({
      data: {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        role: data.role,
      },
    });
  }

  static async update(id: number, data: UpdateUserData) {
    return prisma.user.update({
      where: { id },
      data: {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        role: data.role,
      },
    });
  }

  static async delete(id: number) {
    return prisma.user.delete({ where: { id } });
  }
}
