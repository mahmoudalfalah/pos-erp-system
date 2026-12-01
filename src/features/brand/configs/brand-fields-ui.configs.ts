import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

import type { CreateBrandRegisteredField } from '../types/create-brand.type';

export const BRAND_REGISTERED_FIELDS: CreateBrandRegisteredField[] = [
    {
        id: 'name',
        name: 'name',
        label: 'Brand Name',
        placeholder: 'Enter brand name',
        kind: Input,
    },
    {
        id: 'slug',
        name: 'slug',
        label: 'Brand Slug',
        placeholder: 'Enter brand slug',
        kind: Input,
    },
    {
        id: 'description',
        name: 'description',
        label: 'Brand Description',
        placeholder: 'Enter brand description',
        kind: Textarea,
    },
];
