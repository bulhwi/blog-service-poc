import Link from 'next/link'
import Image from 'next/image'

const logoImg = "/logo/yeonojae_logo_3.svg"

interface FooterLink {
  title: string
  href: string
}
interface FooterSection {
  title: string
  links: FooterLink[]
}

const footerSections: FooterSection[] = [
  {
    title: '이용 약관',
    links: [
      { title: '개인정보처리방침', href: '#privacy' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-white">
      {/* 메인 푸터 영역 */}
      <div className="flex flex-col items-center gap-16 px-0 pb-12 pt-16">
        {/* 링크 섹션들 */}
        <div className="w-full max-w-[1280px] px-8">
          <div className="flex flex-wrap gap-8 lg:flex-nowrap lg:justify-between">
            {footerSections.map((section, index) => (
              <div
                key={index}
                className="flex min-w-[140px] flex-1 flex-col gap-4"
              >
                <h3
                  className="text-sm font-semibold leading-5 text-[#717680]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        href={link.href}
                        className="text-base font-semibold leading-6 text-[#535862] transition-colors hover:text-[#181d27] hover:opacity-80"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 하단 구분선 및 저작권 */}
        <div className="flex w-full max-w-[1280px] flex-col gap-8 px-8">
          {/* 구분선 */}
          <div className="h-px w-full bg-[#e9eaeb]" />

          {/* 로고 및 저작권 */}
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            {/* 로고 영역 */}
            <div className="flex items-center gap-2">
              <div className="relative h-8 w-8">
                <Image
                  src={logoImg}
                  alt="연오재한의원 로고"
                  fill
                  className="object-contain"
                />
              </div>
              <span
                className="text-base font-semibold leading-6 text-[#181d27]"
                style={{ fontFamily: 'Pretendard, sans-serif' }}
              >
                연오재한의원
              </span>
            </div>

            {/* 저작권 텍스트 */}
            <p
              className="text-center text-base font-normal leading-6 text-[#717680] sm:text-right"
              style={{ fontFamily: 'Inter, "Noto Sans KR", sans-serif' }}
            >
              © 2026 연오재한의원. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer;