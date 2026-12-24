import { fail, ok } from '@/types/result.type';

import { validateUpdateCategoryInput } from './update-category.validator';

const validInput = {
    name: 'Electronics',
    slug: 'electronics',
    description: 'All kinds of electronic items',
    isActive: true,
};

describe('validateUpdateCategoryInput', () => {
    it('trims input', () => {
        const result = validateUpdateCategoryInput({
            name: '  Electronics  ',
            slug: '  electronics  ',
            description: '  All kinds of electronic items  ',
            isActive: true,
        });
        expect(result).toStrictEqual(ok(validInput));
    });

    it.each([
        {
            case: 'an empty name',
            field: 'name',
            overrides: { name: '' },
        },
        {
            case: 'a name longer than 40 characters',
            overrides: { name: 'A'.repeat(41) },
            field: 'name',
        },
        {
            case: 'an invalid slug',
            overrides: { slug: 'Invalid Slug!' },
            field: 'slug',
        },
        {
            case: 'a description longer than 255 characters',
            overrides: { description: 'A'.repeat(256) },
            field: 'description',
        },
        {
            case: 'missing status',
            overrides: { isActive: undefined },
            field: 'isActive',
        },
    ])('rejects %case', ({ overrides, field }) => {
        const result = validateUpdateCategoryInput({
            ...validInput,
            ...overrides,
        });
        expect(result).toStrictEqual(
            fail({
                code: 'VALIDATION',
                message: expect.any(String),
                fields: {
                    [field]: [expect.any(String)],
                },
            }),
        );
    });

    it('accepts values at the maximum allowed lengths', () => {
        const input = {
            ...validInput,
            name: 'A'.repeat(40),
            description: 'A'.repeat(200),
        };

        const result = validateUpdateCategoryInput(input);
        expect(result).toStrictEqual(ok(input));
    });
});
