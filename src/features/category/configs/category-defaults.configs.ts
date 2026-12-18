import type { CreateCategoryRawInput } from '../validators/create-category.validator';
import type { UpdateCategoryRawInput } from '../validators/update-category.validator';

export const CATEGORY_FORM_DEFAULT_VALUES = {
    name: '',
    slug: '',
    description: '',
    isActive: true,
} satisfies CreateCategoryRawInput & UpdateCategoryRawInput;
