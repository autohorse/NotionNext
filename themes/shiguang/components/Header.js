import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { MenuList } from './MenuList'

/**
 * 顶部导航：品牌（拾光博客 + Digital Marketing Blog）+ 菜单 + 搜索
 */
export const Header = props => (
  <header className='sticky top-0 z-30 w-full border-b border-gray-100 bg-white/95 backdrop-blur dark:border-gray-800 dark:bg-black/95'>
    <div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8'>
      <SmartLink href='/' className='flex items-baseline gap-2 no-underline'>
        <span className='text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white'>
          {siteConfig('TITLE')}
        </span>
        <span className='hidden text-xs font-semibold uppercase tracking-widest text-[#f26522] sm:inline'>
          Digital Marketing Blog
        </span>
      </SmartLink>
      <div className='flex items-center gap-4'>
        <MenuList {...props} />
        <SmartLink href='/search' aria-label='搜索' className='text-gray-600 no-underline hover:text-[#f26522] dark:text-gray-300'>
          <i className='fas fa-search' />
        </SmartLink>
      </div>
    </div>
  </header>
)
