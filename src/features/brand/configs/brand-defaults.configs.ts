import type { CreateBrandRawInput } from '../validators/create-brand.validator';

export const BRAND_FORM_DEFAULT_VALUES: CreateBrandRawInput = {
    name: '',
    slug: '',
    description: '',
    isActive: true,
};
