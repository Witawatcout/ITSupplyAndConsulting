<script setup lang="ts">
import * as z from "zod";
import type { FormSubmitEvent, AuthFormField } from "@nuxt/ui";
import { useAuthStore } from "@/store/auth";

const auth = useAuthStore();

const toast = useToast();

const fields: AuthFormField[] = [
  {
    name: "email",
    type: "email",
    label: "Email",
    placeholder: "Enter your email",
    required: true,
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    required: true,
  },
];

const schema = z.object({
  email: z.email("Invalid email"),
  password: z
    .string("Password is required")
    .min(4, "Must be at least 8 characters"),
});

type Schema = z.output<typeof schema>;

const onSubmit = async (payload: FormSubmitEvent<Schema>) => {
  try {
    await auth.login(payload.data.email, payload.data.password);
    toast.add({
      title: "Success",
      description: "Login was completed successfully.",
      color: "success",
    });
    navigateTo("/");
  } catch (e) {
    toast.add({
      title: "Fail to Login!",
      description: "Your action was Fail.",
      color: "error",
    });
  }
};
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-4 p-4 flex-1 min-h-screen ">
    <UPageCard class="w-full max-w-md">
      <UAuthForm
        :schema="schema"
        :fields="fields"
        title="Admin Only"
        icon="i-lucide-lock"
        @submit="onSubmit"
      >
      </UAuthForm>
    </UPageCard>
  </div>
</template>
