export interface IStory {
  contentID: number;
  title: string;
  description: string;
  contentType: string;
  text_Content: string;
  imgUrl: string | null;
  categories: string[];
  isFavorite?: boolean;
}
