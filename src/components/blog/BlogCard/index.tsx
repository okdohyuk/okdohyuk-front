import React from 'react';
import Link from '@components/basic/Link';
import { cn } from '@utils/cn';
import { BLOG_CARD_LINK } from '@components/blog/interactiveStyles';
import Board from './Board';
import Discript from './Discript';
import Frame from './Frame';
import { BlogCardFC } from './type';

const BlogCard: BlogCardFC = function BlogCard({ blog, isAdmin = false, type = 'discript', lng }) {
  const { urlSlug } = blog;
  const prefix = lng ? `/${lng}` : '';
  const link = isAdmin
    ? `${prefix}/admin/blog/write?urlSlug=${urlSlug}`
    : `${prefix}/blog/${urlSlug}`;

  return (
    <Link
      href={link}
      analyticsKey={isAdmin ? undefined : 'blog_card_click'}
      analyticsParams={
        isAdmin
          ? undefined
          : {
              post_slug: blog.urlSlug ?? '',
              post_title: (blog.title ?? '').slice(0, 100),
              category: (blog.category ?? '').slice(0, 100),
            }
      }
      // 같은 줄의 카드 높이를 맞추려면 링크도 그리드 칸을 채워야 한다
      className={cn(BLOG_CARD_LINK, type === 'frame' && 'h-full')}
    >
      {
        {
          discript: <Discript blog={blog} />,
          frame: <Frame blog={blog} />,
          board: <Board blog={blog} />,
        }[type]
      }
    </Link>
  );
};

export default BlogCard;
