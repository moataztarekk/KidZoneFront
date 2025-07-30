export interface IStory {
  id: number;
  title: string;
  description: string;
  content: string;
  ageGroup: string;
  imageUrl: string;
  comments: { user: string; text: string }[];
  isFavorite?: boolean;
}
