import type { Input } from '@/components/ui/input';
import type { Textarea } from '@/components/ui/textarea';

import type { CreateBrandInput } from '../validators/create-brand.validator';

export type CreateBrandRegisteredField = Readonly<{
    id: string;
    name: Exclude<keyof CreateBrandInput, 'isActive'>;
    label: string;
    placeholder: string;
    kind: typeof Input | typeof Textarea;
}>;
