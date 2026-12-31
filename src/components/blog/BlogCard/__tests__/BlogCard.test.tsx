import React from 'react';
import { render, screen } from '@testing-library/react';
import { BlogSearch } from '@api/Blog';
import Discript from '../Discript';
import Frame from '../Frame';
import Board from '../Board';
import CardMeta from '../CardMeta';
import ThumbPlaceholder from '../ThumbPlaceholder';
import FrameSkeleton from '../../BlogCardSkeleton/Frame';

const baseBlog: BlogSearch = {
  id: 1,
  urlSlug: 'nextjs-cache',
  title: 'Next.js 캐시 정리',
  contents: '## 들어가며\n본문 **내용**',
  isPublic: true,
  createdAt: '2026-03-04T09:00:00Z',
  tags: ['nextjs', 'cache', 'react', 'ssr'],
};

const hasHueGradient = (root: HTMLElement) =>
  /bg-gradient|from-|via-|to-violet|violet-/.test(root.innerHTML);

describe('blog cards without a thumbnail', () => {
  it.each([
    ['discript', Discript],
    ['frame', Frame],
    ['board', Board],
  ])('%s renders the neutral placeholder, not a gradient', (_, Card) => {
    const { container } = render(<Card blog={baseBlog} />);
    const placeholder = screen.getByTestId('blog-thumb-placeholder');
    expect(placeholder).toHaveTextContent('N');
    expect(placeholder).toHaveAttribute('aria-hidden');
    expect(hasHueGradient(container)).toBe(false);
  });
});

describe('frame card thumbnail', () => {
  it.each([
    ['썸네일이 있는 글', 'https://example.com/images/thumb'],
    ['썸네일이 없는 글', undefined],
  ])('%s도 이미지 칸을 16:9로 유지하고 높이를 고정하지 않는다', (_, thumbnailImage) => {
    // Given: 제목이 두 줄을 넘는 글
    const blog = { ...baseBlog, title: '긴 제목 '.repeat(20), thumbnailImage };

    // When: 바둑판 카드로 그리면
    const { container } = render(<Frame blog={blog} />);

    // Then: 이미지 칸은 비율로, 카드는 내용으로 높이가 정해진다
    const card = container.querySelector('article');
    expect(card?.firstElementChild).toHaveClass('aspect-video');
    expect(card?.outerHTML).not.toMatch(/\bh-(40|44|80|96)\b/);
  });

  it('로딩 카드의 이미지 칸도 고정 높이 없이 16:9로 둔다', () => {
    // Given: 글을 아직 불러오지 못한 상태

    // When: 로딩 카드를 그리면
    const { container } = render(<FrameSkeleton />);

    // Then: Skeleton의 기본 높이가 비율을 덮지 않는다
    const thumb = container.querySelector('article')?.firstElementChild;
    expect(thumb).toHaveClass('aspect-video', 'h-auto');
    expect(thumb).not.toHaveClass('h-32');
  });
});

describe('<ThumbPlaceholder />', () => {
  it('uses the first character of the title, including Hangul', () => {
    render(<ThumbPlaceholder title="  캐시 전략" />);
    expect(screen.getByTestId('blog-thumb-placeholder')).toHaveTextContent('캐');
  });
});

describe('<CardMeta />', () => {
  it('shows an ISO date in tabular mono and at most three tags', () => {
    render(<CardMeta createdAt="2026-03-04T09:00:00Z" tags={baseBlog.tags} />);
    const time = screen.getByText('2026-03-04');
    expect(time.tagName).toBe('TIME');
    expect(time).toHaveClass('font-mono', 'tabular-nums');
    expect(screen.getByText('#cache')).toBeInTheDocument();
    expect(screen.queryByText('#ssr')).toBeNull();
  });

  it('omits the date when it is invalid', () => {
    const { container } = render(<CardMeta createdAt="not-a-date" />);
    expect(container.querySelector('time')).toBeNull();
  });
});
