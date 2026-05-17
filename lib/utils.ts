import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function staggerDelay(index: number, base: number = 0.1) {
  return `${index * base}s`;
}