import type { CreateBrandFormInput } from '../validators/create-brand.validator';

export const BRAND_FORM_DEFAULT_VALUES: CreateBrandFormInput = {
    name: '',
    slug: '',
    description: '',
    isActive: true,
};
