import type { CreateCategoryFormInput } from '../validators/create-category.validator';
import type { UpdateCategoryFormInput } from '../validators/update-category.validator';

export const CATEGORY_FORM_DEFAULT_VALUES = {
    name: '',
    slug: '',
    description: '',
    isActive: true,
} satisfies CreateCategoryFormInput & UpdateCategoryFormInput;
