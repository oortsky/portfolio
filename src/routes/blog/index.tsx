import { createFileRoute } from '@tanstack/react-router';
import { posts } from '@velite';
import { m } from '@/paraglide/messages.js';

import { PostCard } from '@/components/content/post-card';
import { ContentPage } from '@/components/content/content-page';
import { canonical } from '@/lib/seo';

export const Route = createFileRoute('/blog/')({
  component: Blog,
  head: () => ({
    meta: [
      {
        title: m['seo.blog.title']()
      },
      {
        name: 'description',
        content: m['seo.blog.description']()
      }
    ],
    links: [canonical('/blog')]
  })
});

function Blog() {
  return (
    <ContentPage
      title={m['blog_content.title']()}
      description={m['blog_content.description']()}
      data={posts}
      emptyTitle={m['blog_content.empty_title']()}
      emptyDescription={m['blog_content.empty_description']()}
      renderCard={post => <PostCard key={post.slug} post={post} />}
    />
  );
}
