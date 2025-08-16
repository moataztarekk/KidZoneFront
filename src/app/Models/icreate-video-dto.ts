export interface IcreateVideoDto {
  title: string;
  description: string;
  url: string;
  duration?: string;
  categoryIds: number[];
}

