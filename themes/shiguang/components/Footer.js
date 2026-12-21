import { BeiAnGongAn } from '@/components/BeiAnGongAn'
import BeiAnSite from '@/components/BeiAnSite'
import DarkModeButton from '@/components/DarkModeButton'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'

export const Footer = () => {
  const currentYear = new Date().getFullYear()
  const since = siteConfig('SINCE')
  const copyrightDate =
    parseInt(since) < currentYear ? `${since}-${currentYear}` : currentYear
  return (
    <footer className='relative z-10 mt-16 w-full border-t border-gray-100 bg-white dark:border-gray-800 dark:bg-black'>
      <div className='mx-auto max-w-7xl px-4 py-10 md:px-8'>
        <div className='flex flex-wrap items-center justify-between gap-4'>
          <div>
            <div className='text-xl font-extrabold text-gray-900 dark:text-white'>{siteConfig('TITLE')}</div>
            <div className='mt-1 text-xs font-semibold uppercase tracking-widest text-[#f26522]'>Digital Marketing Blog</div>
          </div>
          <div className='flex gap-6 text-sm font-semibold text-gray-600 dark:text-gray-300'>
            <SmartLink href='/category' className='no-underline hover:text-[#f26522]'>分类</SmartLink>
            <SmartLink href='/tag' className='no-underline hover:text-[#f26522]'>标签</SmartLink>
            <SmartLink href='/archive' className='no-underline hover:text-[#f26522]'>归档</SmartLink>
            <SmartLink href='https://www.rocseo.com' className='no-underline hover:text-[#f26522]'>罗氏营销</SmartLink>
          </div>
        </div>
        <div className='mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-6 text-sm text-gray-500 dark:border-gray-800'>
          <span>©{copyrightDate} {siteConfig('AUTHOR')}</span>
          <span className='flex items-center gap-3 text-xs'>
            <BeiAnSite />
            <BeiAnGongAn />
            <DarkModeButton />
          </span>
        </div>
      </div>
    </footer>
  )
}
