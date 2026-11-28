import { Prisma, type Brand as PrismaBrand } from '@/generated/prisma';
import { fail, ok } from '@/types/result.type';
import { mockPrisma } from '@/tests/mocks/db';

import type { Brand } from '../types/brand.type';
import type { CreateBrandInput } from '../validators/create-brand.validator';
import { createBrand } from './create-brand.service';

vi.mock('server-only', () => ({}));

const createdAt = new Date('2026-01-01T00:00:00.000Z');
const updatedAt = new Date('2026-01-02T00:00:00.000Z');

const createBrandInput: CreateBrandInput = {
    name: 'Apple',
    slug: 'apple',
    description: 'Consumer electronics brand',
    isActive: true,
};

const prismaCreateBrand: Prisma.BrandCreateInput = {
    name: 'Apple',
    slug: 'apple',
    description: 'Consumer electronics brand',
    isActive: true,
};

const rawBrand: PrismaBrand = {
    id: '22',
    name: 'Apple',
    slug: 'apple',
    description: 'Consumer electronics brand',
    isActive: true,
    createdAt,
    updatedAt,
    deletedAt: null,
};

const domainBrand: Brand = {
    id: '22',
    name: 'Apple',
    slug: 'apple',
    description: 'Consumer electronics brand',
    isActive: true,
    createdAt,
    updatedAt,
};

describe('Brand Service: createBrand', () => {
    it('should successfully create a brand and return an ok result', async () => {
        mockPrisma.brand.create.mockResolvedValueOnce(rawBrand);

        const result = await createBrand(createBrandInput);

        expect(mockPrisma.brand.create).toHaveBeenCalledWith({
            data: prismaCreateBrand,
        });
        expect(result).toStrictEqual(ok(domainBrand));
    });

    it('should return a domain error if the brand name already exists', async () => {
        const duplicateNameBrand: CreateBrandInput = {
            ...createBrandInput,
            name: 'Duplicate Name',
        };

        const prismaError = new Prisma.PrismaClientKnownRequestError(
            'Unique constraint failed on the fields: (`name`)',
            { code: 'P2002', clientVersion: '5.x', meta: { target: ['name'] } },
        );
        mockPrisma.brand.create.mockRejectedValueOnce(prismaError);

        const result = await createBrand(duplicateNameBrand);

        expect(result).toStrictEqual(
            fail({
                code: 'BRAND_ALREADY_EXISTS',
                message: expect.any(String),
                fields: {
                    name: [expect.stringContaining(duplicateNameBrand.name)],
                },
            }),
        );
    });

    it('should return a domain error if the brand slug already exists', async () => {
        const duplicateSlugBrand: CreateBrandInput = {
            ...createBrandInput,
            slug: 'duplicate-slug',
        };

        const prismaError = new Prisma.PrismaClientKnownRequestError(
            'Unique constraint failed on the fields: (`slug`)',
            { code: 'P2002', clientVersion: '5.x', meta: { target: ['slug'] } },
        );
        mockPrisma.brand.create.mockRejectedValueOnce(prismaError);

        const result = await createBrand(duplicateSlugBrand);

        expect(result).toStrictEqual(
            fail({
                code: 'BRAND_ALREADY_EXISTS',
                message: expect.any(String),
                fields: {
                    slug: [expect.stringContaining(duplicateSlugBrand.slug)],
                },
            }),
        );
    });

    it('should return an UNEXPECTED error for generic database errors', async () => {
        const genericError = new Error('Database connection lost');
        mockPrisma.brand.create.mockRejectedValueOnce(genericError);

        const result = await createBrand(createBrandInput);

        expect(result).toStrictEqual(
            fail({
                code: 'UNEXPECTED',
                message: expect.any(String),
            }),
        );
    });
});
