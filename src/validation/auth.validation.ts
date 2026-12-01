import z from "zod";

export const loginSchemaForm = z.object({
  email: z.email("Please enter a valid email").min(1, "Email is required"),
  password: z.string().min(1, "Password is required"),
});


export const registerSchemaForm = z.object({
  name:z.string().min(3, "Name must be at least 3 characters"),
  email: z.email("Please enter a valid email").min(1, "Email is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  verify_password: z.string(),
}).refine(
    (data) => data.password === data.verify_password,
    {
      message: "Passwords do not match",
      path: ["verify_password"],
    }
  )

export type LoginForm = z.infer<typeof loginSchemaForm>;
export type RegisterForm = z.infer<typeof registerSchemaForm>;
