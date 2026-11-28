'use server';

import { Role } from '@/features/auth';
import { authorizeAction } from '@/features/auth/services/authorize-action.service';
import { fail, ok, type Result } from '@/types/result.type';

import type { BrandDto } from '../dtos/brand.dto';
import { BrandMapper } from '../mappers/brand.mapper';
import { createBrand } from '../services/create-brand.service';
import {
    validateCreateBrandInput,
    type CreateBrandFormInput,
} from '../validators/create-brand.validator';

export const createBrandAction = async (data: CreateBrandFormInput): Promise<Result<BrandDto>> => {
    const isAuthorized = await authorizeAction([Role.ADMIN, Role.MANAGER]);

    if (!isAuthorized.success) {
        return isAuthorized;
    }

    try {
        const validatedResult = validateCreateBrandInput(data);
        if (!validatedResult.success) {
            return validatedResult;
        }

        const result = await createBrand(validatedResult.data);

        if (!result.success) {
            return result;
        }

        return ok(BrandMapper.toDto(result.data));
    } catch (e) {
        console.error('Error in createBrandAction:', e);
        return fail({
            code: 'UNEXPECTED',
            message: 'An unexpected error occurred while creating the brand',
        });
    }
};
