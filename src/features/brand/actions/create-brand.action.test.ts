import { Role } from '@/features/auth';
import { authorizeAction } from '@/features/auth/services/authorize-action.service';
import type { AuthorizedUser } from '@/features/auth/types/auth.types';
import { fail, ok } from '@/types/result.type';

import type { BrandDto } from '../dtos/brand.dto';
import { createBrand } from '../services/create-brand.service';
import type { Brand } from '../types/brand.type';
import {
    validateCreateBrandInput,
    type CreateBrandFormInput,
    type CreateBrandInput,
} from '../validators/create-brand.validator';
import { createBrandAction } from './create-brand.action';

vi.mock('@/features/auth/services/authorize-action.service', () => ({
    authorizeAction: vi.fn(),
}));

const mockAuthorizeAction = vi.mocked(authorizeAction);

vi.mock('../validators/create-brand.validator', () => ({
    validateCreateBrandInput: vi.fn(),
}));

const mockValidateCreateBrandInput = vi.mocked(validateCreateBrandInput);

vi.mock('../services/create-brand.service', () => ({
    createBrand: vi.fn(),
}));

const mockCreateBrand = vi.mocked(createBrand);

const createdAt = new Date('2026-01-01T00:00:00.000Z');
const updatedAt = new Date('2026-01-02T00:00:00.000Z');

const createBrandFormInput: CreateBrandFormInput = {
    name: 'Apple',
    slug: 'apple',
    description: 'Consumer electronics brand',
    isActive: true,
};

const createBrandInput: CreateBrandInput = {
    name: 'Apple',
    slug: 'apple',
    description: 'Consumer electronics brand',
    isActive: true,
};

const domainBrand: Brand = {
    id: 'apple-id',
    name: 'Apple',
    slug: 'apple',
    description: 'Consumer electronics brand',
    isActive: true,
    createdAt,
    updatedAt,
};

const dtoBrand: BrandDto = {
    id: 'apple-id',
    name: 'Apple',
    slug: 'apple',
    description: 'Consumer electronics brand',
    isActive: true,
    createdAt: createdAt.toISOString(),
    updatedAt: updatedAt.toISOString(),
};

const AUTHORIZED_ROLES: readonly Role[] = [Role.ADMIN, Role.MANAGER];

const authorizedUser: AuthorizedUser = {
    id: 'user-id',
    role: AUTHORIZED_ROLES[0],
};

describe('createBrandAction', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should create a brand with valid input and return the DTO', async () => {
        mockAuthorizeAction.mockResolvedValueOnce(ok(authorizedUser));
        mockValidateCreateBrandInput.mockReturnValueOnce(ok(createBrandInput));
        mockCreateBrand.mockResolvedValueOnce(ok(domainBrand));

        const result = await createBrandAction(createBrandFormInput);

        expect(result).toStrictEqual(ok(dtoBrand));
        expect(mockAuthorizeAction).toHaveBeenCalledWith(AUTHORIZED_ROLES);
        expect(mockValidateCreateBrandInput).toHaveBeenCalledWith(createBrandFormInput);
        expect(mockCreateBrand).toHaveBeenCalledWith(createBrandInput);
    });

    it('should propagate authorization error if the user is not authorized', async () => {
        const authorizationFailure = fail({
            code: 'AUTH_FORBIDDEN',
            message: 'User does not have permission to perform this action.',
        });

        mockAuthorizeAction.mockResolvedValueOnce(authorizationFailure);

        const result = await createBrandAction(createBrandFormInput);

        expect(result).toStrictEqual(authorizationFailure);
        expect(mockAuthorizeAction).toHaveBeenCalledWith(AUTHORIZED_ROLES);
        expect(mockValidateCreateBrandInput).not.toHaveBeenCalled();
        expect(mockCreateBrand).not.toHaveBeenCalled();
    });

    it('should propagate validation errors if input is invalid', async () => {
        mockAuthorizeAction.mockResolvedValueOnce(ok(authorizedUser));

        const validationFailure = fail({
            code: 'VALIDATION',
            message: 'Invalid input data',
            fields: {
                slug: ['missing slug'],
            },
        });

        mockValidateCreateBrandInput.mockReturnValueOnce(validationFailure);

        const result = await createBrandAction(createBrandFormInput);

        expect(result).toStrictEqual(validationFailure);
        expect(mockAuthorizeAction).toHaveBeenCalledWith(AUTHORIZED_ROLES);
        expect(mockValidateCreateBrandInput).toHaveBeenCalledWith(createBrandFormInput);
        expect(mockCreateBrand).not.toHaveBeenCalled();
    });

    it('should propagate service errors', async () => {
        mockAuthorizeAction.mockResolvedValueOnce(ok(authorizedUser));
        mockValidateCreateBrandInput.mockReturnValueOnce(ok(createBrandInput));

        const serviceError = fail({
            code: 'BRAND_ALREADY_EXISTS',
            message: 'A brand with the same unique fields already exists.',
        });
        mockCreateBrand.mockResolvedValueOnce(serviceError);

        const result = await createBrandAction(createBrandFormInput);

        expect(result).toStrictEqual(serviceError);
        expect(mockAuthorizeAction).toHaveBeenCalledWith(AUTHORIZED_ROLES);
        expect(mockValidateCreateBrandInput).toHaveBeenCalledWith(createBrandFormInput);
        expect(mockCreateBrand).toHaveBeenCalledWith(createBrandInput);
    });

    it('should return an UNEXPECTED failure if something goes wrong', async () => {
        mockAuthorizeAction.mockResolvedValueOnce(ok(authorizedUser));
        mockValidateCreateBrandInput.mockReturnValueOnce(ok(createBrandInput));
        mockCreateBrand.mockRejectedValueOnce(new Error('Something went wrong'));

        const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

        try {
            const result = await createBrandAction(createBrandFormInput);

            expect(result).toStrictEqual(
                fail({
                    code: 'UNEXPECTED',
                    message: 'An unexpected error occurred while creating the brand',
                }),
            );
            expect(mockAuthorizeAction).toHaveBeenCalledWith(AUTHORIZED_ROLES);
            expect(mockValidateCreateBrandInput).toHaveBeenCalledWith(createBrandFormInput);
            expect(mockCreateBrand).toHaveBeenCalledWith(createBrandInput);
        } finally {
            consoleErrorSpy.mockRestore();
        }
    });
});
