import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { formatDateFmt } from '@/lib/utils/formatDate'

/**
 * 文章页头部：分类 + 大标题 + 作者日期 + 标签
 */
export const PostMeta = props => {
  const { post } = props
  const { locale } = useGlobal()
  return (
    <section className='mb-8 mt-4'>
      {post?.type !== 'Page' && post?.category && (
        <SmartLink href={`/category/${post.category}`} className='text-xs font-bold uppercase tracking-widest text-[#f26522] no-underline hover:underline'>
          {post.category}
        </SmartLink>
      )}
      <h1 className='mt-3 text-3xl font-extrabold leading-tight text-gray-900 dark:text-white md:text-[2.6rem] md:leading-[1.2]'>
        {post?.title}
      </h1>
      {post?.summary && (
        <p className='mt-4 text-lg leading-8 text-gray-500 dark:text-gray-400'>{post.summary}</p>
      )}
      <div className='mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-gray-100 pb-6 text-sm text-gray-400 dark:border-gray-800'>
        <span className='font-semibold text-gray-700 dark:text-gray-200'>{siteConfig('AUTHOR')}</span>
        {post?.type !== 'Page' && (
          <>
            <span>|</span>
            <SmartLink href={`/archive#${formatDateFmt(post?.publishDate, 'yyyy-MM')}`} className='no-underline hover:text-[#f26522]'>
              {post?.publishDay}
            </SmartLink>
            <span>|</span>
            <span>{locale.COMMON.LAST_EDITED_TIME}: {post?.lastEditedDay}</span>
          </>
        )}
        {post?.tagItems?.map(tag => (
          <SmartLink key={tag.name} href={`/tag/${encodeURIComponent(tag.name)}`} className='rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-500 no-underline hover:text-[#f26522] dark:bg-gray-800 dark:text-gray-400'>
            {tag.name}
          </SmartLink>
        ))}
      </div>
    </section>
  )
}
