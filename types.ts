export interface Photo {
  id: string;
  file: File;
  previewUrl: string;
  base64?: string;
}

export interface StoryResponse {
  title: string;
  narrative: string;
}
