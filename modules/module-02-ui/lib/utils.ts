import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// cn() merges conditional class names the shadcn/ui way.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
