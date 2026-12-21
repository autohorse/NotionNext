import LazyImage from '@/components/LazyImage'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'

const isNewPost = post => {
  const d = post?.date?.start_date || post?.publishDate || post?.createdTime
  if (!d) return false
  const t = new Date(d).getTime()
  return !isNaN(t) && Date.now() - t < 3 * 24 * 3600 * 1000
}

/**
 * 文章卡片：封面 + 角标 + 分类 + 标题 + 摘要（Neil Patel 博客频道页风格）
 */
const BlogItem = ({ post, featured }) => {
  const showCover =
    siteConfig('SHIGUANG_POST_LIST_COVER', null, CONFIG) &&
    post?.pageCoverThumbnail
  const isNew = isNewPost(post)
  return (
    <article className='group flex flex-col'>
      <SmartLink href={post?.href} className='relative block overflow-hidden rounded-xl no-underline'>
        {showCover ? (
          <LazyImage
            src={post.pageCoverThumbnail}
            alt={post?.title}
            className='aspect-[5/3] w-full object-cover transition duration-300 group-hover:scale-105'
          />
        ) : (
          <div className='flex aspect-[5/3] w-full items-center justify-center bg-gradient-to-br from-[#0f2040] to-[#f26522] px-6 text-center text-lg font-bold text-white'>
            {post?.category || '拾光博客'}
          </div>
        )}
        {isNew && (
          <span className='absolute left-3 top-3 rounded bg-[#f26522] px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white'>New</span>
        )}
        {featured && !isNew && (
          <span className='absolute left-3 top-3 rounded bg-[#0f2040] px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white'>Featured</span>
        )}
      </SmartLink>
      <div className='flex flex-1 flex-col pt-5'>
        {post.category && (
          <SmartLink href={`/category/${post.category}`} className='text-xs font-bold uppercase tracking-widest text-[#f26522] no-underline hover:underline'>
            {post.category}
          </SmartLink>
        )}
        <h2 className='mt-2 text-xl font-extrabold leading-snug text-gray-900 dark:text-gray-100'>
          <SmartLink href={post?.href} className='no-underline hover:text-[#f26522]'>
            {post?.title}
          </SmartLink>
        </h2>
        {!post.results && post.summary && (
          <p className='mt-2 line-clamp-3 text-sm leading-6 text-gray-500 dark:text-gray-400'>{post.summary}</p>
        )}
        {post.results && (
          <p className='mt-2 line-clamp-3 text-sm leading-6 text-gray-500 dark:text-gray-400'>
            {post.results.map((r, i) => (<span key={i}>{r}</span>))}
          </p>
        )}
        <div className='mt-auto pt-4 text-xs text-gray-400'>
          {siteConfig('AUTHOR')} · {post.date?.start_date || post.createdTime}
          {post?.tagItems?.length > 0 && (
            <span className='ml-2'>
              {post.tagItems.slice(0, 2).map(tag => (
                <SmartLink key={tag.name} href={`/tag/${encodeURIComponent(tag.name)}`} className='mr-1 rounded bg-gray-100 px-1.5 py-0.5 text-gray-500 no-underline hover:text-[#f26522] dark:bg-gray-800 dark:text-gray-400'>
                  {tag.name}
                </SmartLink>
              ))}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
export default BlogItem
