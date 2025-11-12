export interface Post {
  id: number;
  title: string;
  excerpt: string;
  slug: string;
  author: string;
  date: string;
  content: string;
}

export const posts: Post[] = [
  {
    id: 1,
    title: 'First Post',
    excerpt: 'This is the excerpt for the first post.',
    slug: 'first-post',
    author: 'John Doe',
    date: '2023-01-01',
    content: 'This is the full content of the first post. It is longer than the excerpt and contains more details.',
  },
  {
    id: 2,
    title: 'Second Post',
    excerpt: 'This is the excerpt for the second post.',
    slug: 'second-post',
    author: 'Jane Smith',
    date: '2023-01-02',
    content: 'This is the full content of the second post. It is longer than the excerpt and contains more details.',
  },
  {
    id: 3,
    title: 'Third Post',
    excerpt: 'This is the excerpt for the third post.',
    slug: 'third-post',
    author: 'Peter Jones',
    date: '2023-01-03',
    content: 'This is the full content of the third post. It is longer than the excerpt and contains more details.',
  },
];
