import SmartLink from '@/components/SmartLink'
/**
 * 罗氏营销转化区块（参考 Neil Patel 博客列表中间的转化带，文案克制）
 */
export const CtaBlock = () => (
  <section className='my-4 rounded-2xl bg-[#0f2040] px-8 py-12 text-center text-white md:col-span-2 lg:col-span-3'>
    <p className='text-sm font-semibold tracking-widest text-[#f26522]'>ROCSEO</p>
    <h2 className='mt-3 text-2xl font-extrabold md:text-3xl'>罗氏营销 · 专注品牌营销与广告增长</h2>
    <p className='mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-300'>
      品牌建设、内容营销与 Google / Facebook / TikTok 广告投放，用数据驱动增长。
    </p>
    <SmartLink href='https://www.rocseo.com' className='mt-6 inline-block rounded-full bg-[#f26522] px-8 py-3 text-sm font-bold text-white no-underline hover:bg-[#d9541a]'>
      访问罗氏营销
    </SmartLink>
  </section>
)
export default CtaBlock
