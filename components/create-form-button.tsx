"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PlusIcon, Loader2Icon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";
import { useForm, Controller } from "react-hook-form";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";
import { formSchema, type FormSchemaType } from "@/schemas/form";
import { createForm } from "@/actions/form";
import { useState } from "react";
import { useRouter } from "next/navigation";

const CreateFormButton = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const form = useForm<FormSchemaType>({
    resolver: standardSchemaResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const onSubmit = async (data: FormSchemaType) => {
    try {
      const formId = await createForm(data);
      toast.success("Form created successfully", {
        description: `Form created successfully with ID: ${formId}`, //TODO: Remove this
      });
      setOpen(false);
      router.push(`/builder/${formId}`);
    } catch (error) {
      toast.error("Error creating form", {
        description: error instanceof Error ? error.message : "Internal server error",
        richColors: true,
      });
      console.error("Error creating form", error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant='outline'
          className='group border border-primary/20 h-[190px] items-center justify-center flex flex-col hover:border-primary cursor-pointer border-dashed gap-4'
        >
          <PlusIcon className='size-8 text-muted-foreground group-hover:text-primary' />
          <p className='font-bold text-xl text-muted-foreground group-hover:text-primary'>
            New Form
          </p>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a new form</DialogTitle>
          <DialogDescription>Create a new form to collect data from your users</DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} id='create-form-form'>
          <FieldGroup>
            <Controller
              control={form.control}
              name='name'
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                  <Input id={field.name} {...field} />
                  <FieldDescription>
                    Add a name to your form to help you identify it later
                  </FieldDescription>
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name='description'
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                  <Textarea
                    id={field.name}
                    {...field}
                    className='resize-none min-h-20 max-h-40'
                    rows={5}
                  />
                  <FieldDescription>
                    Add a short note to help identify this form later
                  </FieldDescription>
                  {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button
            form='create-form-form'
            className='w-full'
            type='submit'
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? (
              <Loader2Icon className='size-4 animate-spin' />
            ) : (
              "Create form"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateFormButton;
