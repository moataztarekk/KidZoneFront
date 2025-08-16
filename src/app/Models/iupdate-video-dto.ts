export interface IUpdateVideoDto {
  title?: string | null;
  description?: string | null;

  // Video-specific
  url?: string | null;
  duration?: string | null;

  // Categories IDs
  categoryIds?: number[] | null;
}
