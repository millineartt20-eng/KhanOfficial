
export interface Service {
  title: string;
  description: string;
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  imageUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
}
