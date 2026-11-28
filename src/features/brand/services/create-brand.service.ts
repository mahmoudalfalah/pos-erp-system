import 'server-only';

import { db } from '@/lib/db';
import { getPrismaUniqueFields } from '@/utils/prisma-errors.util';
import { fail, ok, type Result } from '@/types/result.type';

import { BrandMapper } from '../mappers/brand.mapper';
import type { Brand } from '../types/brand.type';
import type { CreateBrandInput } from '../validators/create-brand.validator';

export const createBrand = async (input: CreateBrandInput): Promise<Result<Brand>> => {
    try {
        const rawBrand = await db.brand.create({
            data: BrandMapper.toPrismaCreate(input),
        });

        return ok(BrandMapper.toDomain(rawBrand));
    } catch (e) {
        const uniqueFields = getPrismaUniqueFields(e);

        if (uniqueFields) {
            const fields: Record<string, string[]> = {};

            if (uniqueFields.includes('name')) {
                fields.name = [`Brand with name "${input.name}" already exists.`];
            }
            if (uniqueFields.includes('slug')) {
                fields.slug = [`Brand with slug "${input.slug}" already exists.`];
            }

            return fail({
                code: 'BRAND_ALREADY_EXISTS',
                message: 'A brand with the same unique fields already exists.',
                fields,
            });
        }
        return fail({
            code: 'UNEXPECTED',
            message: 'An unexpected error occurred while creating the brand',
        });
    }
};
