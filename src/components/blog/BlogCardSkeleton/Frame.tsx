import React from 'react';
import Skeleton from '@components/basic/Skeleton';
import { BLOG_PANEL } from '@components/blog/interactiveStyles';

function Frame() {
  return (
    <article className={`${BLOG_PANEL} flex h-full flex-col overflow-hidden`}>
      {/* Skeleton의 기본 높이(h-32)가 남으면 비율이 무시되므로 h-auto로 푼다 */}
      <Skeleton className="aspect-video h-auto w-full shrink-0 rounded-none" />

      <div className="flex flex-1 flex-col p-4">
        {/* 제목: 최대 2줄. 둘째 줄은 짧게 두어 잘린 제목임을 암시 */}
        <div className="flex h-11 flex-col gap-2">
          <Skeleton className="h-4 rounded-sm" />
          <Skeleton className="h-4 w-3/5 rounded-sm" />
        </div>

        {/* 본문: 3줄 (line-clamp와 동일한 줄 수) */}
        <div className="mt-2 flex h-17 flex-col gap-2">
          <Skeleton className="h-3 rounded-sm" />
          <Skeleton className="h-3 rounded-sm" />
          <Skeleton className="h-3 w-2/3 rounded-sm" />
        </div>

        <Skeleton className="mt-3 h-4 w-20 rounded-sm" />
      </div>
    </article>
  );
}

export default Frame;
