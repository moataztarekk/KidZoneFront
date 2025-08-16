export interface IContentDetails {
  isFavorite?: boolean;
  contentID: number;
  title: string;
  description: string;
  contentType: string;
  createdAt?: string | null;

  //images
  url: string;
  duration?: number;

  //story
  text_Content?: string | null;
  imgUrl?: string | null;

  categories: string[];
}
