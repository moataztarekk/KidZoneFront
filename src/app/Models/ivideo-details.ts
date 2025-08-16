export interface IVideoDetails {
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

  likes?: number;
  dislikes?: number;

  comments?: { user: string; content: string }[];
}
