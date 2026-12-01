import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { createBrandAction } from '../actions/create-brand.action';
import { BRAND_FORM_DEFAULT_VALUES } from '../configs/brand-defaults.configs';
import {
    createBrandSchema,
    type CreateBrandFormInput,
    type CreateBrandInput,
} from '../validators/create-brand.validator';

export const useCreateBrandDialog = (onCreated?: () => void) => {
    const [open, setOpen] = useState(false);

    const form = useForm<CreateBrandFormInput, unknown, CreateBrandInput>({
        resolver: zodResolver(createBrandSchema),
        mode: 'onTouched',
        defaultValues: BRAND_FORM_DEFAULT_VALUES,
    });

    const handleOpenChange = (nextOpen: boolean) => {
        setOpen(nextOpen);
        if (!nextOpen) {
            form.reset();
        }
    };

    const onSubmit = async (data: CreateBrandInput) => {
        form.clearErrors('root');
        try {
            const result = await createBrandAction(data);
            if (!result.success) {
                form.setError('root.server', {
                    type: 'server',
                    message: result.error.message,
                });

                return;
            }
            toast.success('Brand created successfully!');
            onCreated?.();
            handleOpenChange(false);
        } catch (error) {
            console.error('Error creating brand:', error);
            form.setError('root.server', {
                type: 'server',
                message: 'Something went wrong. Please try again.',
            });
        }
    };

    const handleSubmit = form.handleSubmit(onSubmit);

    return {
        open,
        handleOpenChange,
        register: form.register,
        control: form.control,
        handleSubmit,
        errors: form.formState.errors,
        isSubmitting: form.formState.isSubmitting,
    };
};
