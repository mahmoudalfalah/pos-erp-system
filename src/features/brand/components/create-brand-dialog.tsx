'use client';

import { Controller } from 'react-hook-form';

import { DynamicField } from '@/components/shared/forms/dynamic-field/dynamic-field';
import { EntityDialogForm } from '@/components/shared/forms/entity-dialog-form/entity-dialog-form';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Switch } from '@/components/ui/switch';

import { BRAND_REGISTERED_FIELDS } from '../configs/brand-fields-ui.configs';
import { useCreateBrandDialog } from '../hooks/use-create-brand-dialog';

export function CreateBrandDialog({ onCreated }: { onCreated?: () => void }) {
    const { open, handleOpenChange, register, control, handleSubmit, errors, isSubmitting } =
        useCreateBrandDialog(onCreated);

    return (
        <EntityDialogForm
            handleOpenChange={handleOpenChange}
            open={open}
            trigger={<Button variant="outline">Create Brand</Button>}
            title="Create Brand"
            description="Enter the details for the new brand."
            actionLabel="Create"
            loadingLabel="Creating"
            isSubmitting={isSubmitting}
            onSubmit={handleSubmit}
        >
            <FieldGroup>
                {BRAND_REGISTERED_FIELDS.map((field) => (
                    <DynamicField
                        key={field.id}
                        id={field.name}
                        label={field.label}
                        placeholder={field.placeholder}
                        registerProps={register(field.name)}
                        component={field.kind}
                        errorMessage={errors[field.name]?.message}
                    />
                ))}
                <Controller
                    name="isActive"
                    control={control}
                    render={({ field, fieldState }) => (
                        <Field orientation="horizontal">
                            <Switch
                                id={field.name}
                                checked={field.value}
                                onCheckedChange={field.onChange}
                            />
                            <FieldLabel htmlFor={field.name}>Is Active</FieldLabel>
                            {fieldState.error && (
                                <FieldError>{fieldState.error.message}</FieldError>
                            )}
                        </Field>
                    )}
                />
                {errors.root?.server?.message && (
                    <p className="text-sm text-red-500">{errors.root.server.message}</p>
                )}
            </FieldGroup>
        </EntityDialogForm>
    );
}

export default CreateBrandDialog;
