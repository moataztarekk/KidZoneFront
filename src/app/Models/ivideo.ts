export interface IVideo {
  contentID: number;
  title: string;
  description: string;
  contentType: string;
  createdAt: string | null;
  url: string;
  duration: string;
  text_Content: string | null;
  imgUrl: string | null;
  categories: string[];
  likes?: number;
  dislikes?: number;
  comments?: { user: string; content: string }[];
}
