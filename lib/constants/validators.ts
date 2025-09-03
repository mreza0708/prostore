import { z } from "zod";

export const inserProductSchema = z.object({
  name: z.string().min(3, "Name mubt be at last 3 charectors"),
  slug: z.string().min(3, "Slug mubt be at last 3 charectors"),
  category: z.string().min(3, "Category mubt be at last 3 charectors"),
  brand: z.string().min(3, "Brand mubt be at last 3 charectors"),
  description: z.string().min(3, "Description mubt be at last 3 charectors"),
  stock: z.coerce.number(),
  images: z.array(z.string()).min(1, "Product must have at least one image"),  // می‌تونه آرایه‌ای از رشته‌ها (آدرس عکس) باشه
  isFeatured: z.boolean(),
  banner: z.string().nullable(),
  price : z.number()