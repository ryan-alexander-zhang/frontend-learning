import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Shared className utility.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
