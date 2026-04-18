export type Post = {
  slug: string;
  title: string;
  content: string;
};

const posts: Post[] = [
  {
    slug: "first-post",
    title: "First Post",
    content: "This is the first blog post.",
  },
  {
    slug: "second-post",
    title: "Second Post",
    content: "This is the second blog post.",
  },
];

export async function getPosts(): Promise<Post[]> {
  return posts;
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return posts.find((post) => post.slug === slug);
}
