'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  subItems?: Array<{ label: string; href: string; external?: boolean }>;
}

const mainNavigation: NavItem[] = [
  {
    label: '병원소개',
    href: 'http://localhost:3003/',
    external: true,
    subItems: [
      { label: '왜 연오재한의원 한약인가', href: 'http://localhost:3003/#why', external: true },
      { label: '의료진 소개', href: 'http://localhost:3003/#doctors', external: true },
    ]
  },
  {
    label: '진단·검사센터',
    href: 'http://localhost:3003/diagnostics',
    external: true,
  },
  {
    label: '맞춤한약치료',
    href: 'http://localhost:3003/personalized-herbal-medicine',
    external: true,
  },
  {
    label: '질환별 클리닉',
    href: 'http://localhost:3003/#service-grid',
    external: true,
    subItems: [
      { label: '근골격·통증·추나 클리닉', href: 'http://localhost:3003/clinics/musculoskeletal', external: true },
      { label: '소아·성장 클리닉', href: 'http://localhost:3003/clinics/pediatrics-growth', external: true },
      { label: '대사질환·다이어트 클리닉', href: 'http://localhost:3003/clinics/metabolic-weight-loss', external: true },
      { label: '여성 클리닉', href: 'http://localhost:3003/clinics/womens-health', external: true },
      { label: '피부·면역 클리닉', href: 'http://localhost:3003/clinics/skin-immunity', external: true },
      { label: '두뇌·자율신경 클리닉', href: 'http://localhost:3003/clinics/autonomic', external: true },
      { label: '안면·이명·난청 클리닉', href: 'http://localhost:3003/clinics/ear-nose-throat', external: true },
    ]
  },
  {
    label: '블로그',
    href: '/blog',
  },
];

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [isSubheaderVisible, setIsSubheaderVisible] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleMouseEnter = (label: string, hasSubItems: boolean) => {
    if (hasSubItems) {
      setActiveSubmenu(label);
      setIsSubheaderVisible(true);
    } else {
      setActiveSubmenu(null);
      setIsSubheaderVisible(false);
    }
  };

  const handleMouseLeave = () => {
    setActiveSubmenu(null);
    setIsSubheaderVisible(false);
  };

  const handleLinkClick = () => {
    setActiveSubmenu(null);
    setIsSubheaderVisible(false);
  };

  const renderLink = (item: { href: string; external?: boolean; label: string }, className: string, onClick?: () => void) => {
    if (item.external) {
      return (
        <a href={item.href} className={className} onClick={onClick}>
          {item.label}
        </a>
      );
    }
    return (
      <Link href={item.href} className={className} onClick={onClick}>
        {item.label}
      </Link>
    );
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      onMouseLeave={handleMouseLeave}
    >
      {/* 메인 헤더 */}
      <div className="bg-[#1d0905] min-h-[64px]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-[64px]">
            {/* 로고 */}
            <a
              href="http://localhost:3003/"
              className="flex items-center transition-opacity hover:opacity-80"
            >
              <Image
                src="/logo/logo.png"
                alt="연오재한의원"
                width={157}
                height={31}
                className="h-[31px] w-auto"
                priority
              />
            </a>

            {/* 데스크탑 메뉴 */}
            <nav className="hidden lg:flex items-center gap-5">
              {mainNavigation.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.label, !!item.subItems)}
                >
                  {item.external ? (
                    <a
                      href={item.href}
                      className={`
                        flex items-center gap-1.5 px-3 py-2 text-white/80 text-base font-semibold
                        transition-all duration-200 hover:text-white
                        ${item.subItems ? 'group' : ''}
                      `}
                      style={{ fontFamily: 'Pretendard, -apple-system, BlinkMacSystemFont, sans-serif' }}
                    >
                      {item.label}
                      {item.subItems && (
                        <ChevronDown
                          className={`
                            w-4 h-4 transition-transform duration-200
                            ${activeSubmenu === item.label ? 'rotate-180' : ''}
                          `}
                        />
                      )}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className={`
                        flex items-center gap-1.5 px-3 py-2 text-white/80 text-base font-semibold
                        transition-all duration-200 hover:text-white
                        ${item.subItems ? 'group' : ''}
                      `}
                      style={{ fontFamily: 'Pretendard, -apple-system, BlinkMacSystemFont, sans-serif' }}
                    >
                      {item.label}
                      {item.subItems && (
                        <ChevronDown
                          className={`
                            w-4 h-4 transition-transform duration-200
                            ${activeSubmenu === item.label ? 'rotate-180' : ''}
                          `}
                        />
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* 오른쪽 유틸리티 링크 */}
            <div className="hidden lg:flex items-center">
            </div>

            {/* 모바일 메뉴 버튼 */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-lg"
              aria-label={isMobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={isMobileMenuOpen}
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center space-y-1.5">
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-6 h-0.5 bg-white block"
                />
                <motion.span
                  animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="w-6 h-0.5 bg-white block"
                />
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-6 h-0.5 bg-white block"
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* 서브헤더 - Hover 시 표시 (메가메뉴) */}
      <AnimatePresence>
        {isSubheaderVisible && activeSubmenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white border-b border-neutral-200 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-6">
              {(() => {
                const currentNav = mainNavigation.find(nav => nav.label === activeSubmenu);
                const subItems = currentNav?.subItems || [];
                const isClinicMenu = activeSubmenu === '질환별 클리닉';

                if (isClinicMenu && subItems.length > 4) {
                  const midPoint = Math.ceil(subItems.length / 2);
                  const firstColumn = subItems.slice(0, midPoint);
                  const secondColumn = subItems.slice(midPoint);

                  return (
                    <div className="flex justify-center gap-16">
                      <ul className="space-y-3">
                        {firstColumn.map((subItem) => (
                          <li key={subItem.label}>
                            <a
                              href={subItem.href}
                              className="text-neutral-700 text-sm hover:text-blue-600 transition-colors font-medium"
                            >
                              {subItem.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                      <ul className="space-y-3">
                        {secondColumn.map((subItem) => (
                          <li key={subItem.label}>
                            <a
                              href={subItem.href}
                              className="text-neutral-700 text-sm hover:text-blue-600 transition-colors font-medium"
                            >
                              {subItem.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                }

                return (
                  <div className="flex justify-center">
                    <ul className="flex items-center space-x-8">
                      {subItems.map((subItem) => (
                        <li key={subItem.label}>
                          <a
                            href={subItem.href}
                            className="text-neutral-700 text-sm hover:text-blue-600 transition-colors font-medium"
                            onClick={handleLinkClick}
                          >
                            {subItem.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 모바일 메뉴 */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 top-[64px] bg-[#1d0905] z-40 lg:hidden"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <nav className="h-full overflow-y-auto scrollbar-hide">
              <div className="px-4 py-6 space-y-1">
                {mainNavigation.map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between items-center border-b border-white/10">
                      {item.external ? (
                        <a
                          href={item.href}
                          className="text-white/80 font-medium text-base py-4 flex-1 hover:text-white transition-colors"
                          onClick={() => !item.subItems && setIsMobileMenuOpen(false)}
                          style={{ fontFamily: 'Pretendard, -apple-system, BlinkMacSystemFont, sans-serif' }}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="text-white/80 font-medium text-base py-4 flex-1 hover:text-white transition-colors"
                          onClick={() => !item.subItems && setIsMobileMenuOpen(false)}
                          style={{ fontFamily: 'Pretendard, -apple-system, BlinkMacSystemFont, sans-serif' }}
                        >
                          {item.label}
                        </Link>
                      )}
                      {item.subItems && (
                        <button
                          onClick={() => setActiveSubmenu(
                            activeSubmenu === item.label ? null : item.label
                          )}
                          className="text-white/60 p-4 -mr-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                          aria-label={`${item.label} 서브메뉴 ${activeSubmenu === item.label ? '닫기' : '열기'}`}
                        >
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-200 ${
                              activeSubmenu === item.label ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {/* 서브메뉴 아코디언 */}
                    <AnimatePresence>
                      {item.subItems && activeSubmenu === item.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden bg-black/20"
                        >
                          <div className="px-4 py-2 space-y-1">
                            {item.subItems.map((subItem) => (
                              <a
                                key={subItem.label}
                                href={subItem.href}
                                className="block py-3 px-2 text-white/70 text-sm hover:text-white transition-colors rounded-lg"
                                onClick={() => setIsMobileMenuOpen(false)}
                                style={{ fontFamily: 'Pretendard, -apple-system, BlinkMacSystemFont, sans-serif' }}
                              >
                                {subItem.label}
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 모바일 오버레이 */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;
