export interface IVideo {
  id: number;
  title: string;
  url: string;
  ageGroup: string;
  likes: number;
  dislikes: number;
  views: number;
  comments: { user: string; content: string }[];
}
