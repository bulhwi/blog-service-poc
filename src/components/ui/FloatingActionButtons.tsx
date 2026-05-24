'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FloatingActionButtonsProps {
  showTopButtonAfter?: number;
}

export const FloatingActionButtons: React.FC<FloatingActionButtonsProps> = ({
  showTopButtonAfter = 300,
}) => {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > showTopButtonAfter);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showTopButtonAfter]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="fixed right-4 lg:right-6 top-1/2 -translate-y-1/2 z-[45] flex flex-col items-center gap-3">
      {/* 세로 바 (데스크탑만) */}
      <div className="hidden lg:block w-[60px] h-[240px] relative">
        {/* 배경 바 */}
        <div className="absolute inset-0 bg-gray-600/20 rounded-full backdrop-blur-sm" />

        {/* 버튼 컨테이너 */}
        <div className="relative h-full flex flex-col items-center justify-center gap-5 py-4">
          {/* 전화상담 버튼 */}
          <a
            href="tel:031-994-2378"
            className="relative group"
            aria-label="전화상담"
          >
            <div className="w-[26px] h-[26px] rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
              <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.0904 13.5455V16.2691C18.0914 16.522 18.0395 16.7722 17.938 17.0039C17.8366 17.2356 17.6877 17.4435 17.501 17.6145C17.3144 17.7854 17.094 17.9155 16.854 17.9965C16.614 18.0775 16.3597 18.1076 16.1074 18.0849C13.3084 17.7813 10.6198 16.8267 8.25753 15.2977C6.05976 13.9038 4.19643 12.044 2.79988 9.85048C1.26262 7.48203 0.305956 4.78547 0.00738302 1.97925C-0.0153476 1.72819 0.0145461 1.47517 0.0951606 1.23627C0.175775 0.997379 0.305345 0.777856 0.475619 0.59168C0.645893 0.405505 0.853139 0.256757 1.08417 0.154906C1.31519 0.0530545 1.56494 0.000331044 1.8175 9.36389e-05H4.54633C4.98776 -0.00424272 5.41572 0.151778 5.75043 0.439077C6.08514 0.726377 6.30376 1.12535 6.36554 1.56163C6.48072 2.43325 6.69432 3.28906 7.00227 4.11274C7.12465 4.43769 7.15114 4.79084 7.07859 5.13035C7.00605 5.46987 6.8375 5.78151 6.59294 6.02835C5.91086 6.70913 5.75566 7.77262 6.3236 8.55118C7.21696 9.77584 8.29688 10.8536 9.52397 11.7452C10.3042 12.312 11.368 12.1569 12.0506 11.4756C12.2979 11.2315 12.6101 11.0633 12.9503 10.9908C13.2905 10.9184 13.6443 10.9449 13.9699 11.067C14.7951 11.3744 15.6526 11.5876 16.5259 11.7025C16.9677 11.7647 17.3713 11.9869 17.6597 12.3267C17.9482 12.6665 18.1015 13.1003 18.0904 13.5455Z" fill="white"/>
              </svg>
            </div>
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-800 text-white text-sm rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              전화상담
            </span>
          </a>

          {/* 오시는 길 버튼 */}
          <a
            href="http://localhost:3003/#location"
            className="relative group"
            aria-label="오시는 길"
          >
            <div className="w-[26px] h-[26px] rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
              <svg width="15" height="19" viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.5 9.375C8.01562 9.375 8.45719 9.19156 8.82469 8.82469C9.19219 8.45781 9.37562 8.01625 9.375 7.5C9.37437 6.98375 9.19094 6.5425 8.82469 6.17625C8.45844 5.81 8.01687 5.62625 7.5 5.625C6.98312 5.62375 6.54187 5.8075 6.17625 6.17625C5.81062 6.545 5.62687 6.98625 5.625 7.5C5.62312 8.01375 5.80687 8.45531 6.17625 8.82469C6.54562 9.19406 6.98687 9.3775 7.5 9.375ZM7.5 18.75C4.98437 16.6094 3.10562 14.6212 1.86375 12.7856C0.621875 10.95 0.000625 9.25062 0 7.6875C0 5.34375 0.754063 3.47656 2.26219 2.08594C3.77031 0.695312 5.51625 0 7.5 0C9.48375 0 11.23 0.695312 12.7387 2.08594C14.2475 3.47656 15.0012 5.34375 15 7.6875C15 9.25 14.3791 10.9494 13.1372 12.7856C11.8953 14.6219 10.0162 16.61 7.5 18.75Z" fill="white"/>
              </svg>
            </div>
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-800 text-white text-sm rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              오시는 길
            </span>
          </a>

          {/* 유튜브 버튼 */}
          <a
            href="https://www.youtube.com/@kormedlab"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group"
            aria-label="유튜브"
          >
            <div className="w-[26px] h-[26px] rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="white"/>
              </svg>
            </div>
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-800 text-white text-sm rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              유튜브
            </span>
          </a>

          {/* 인스타그램 버튼 */}
          <a
            href="https://www.instagram.com/yeonojae_/#"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group"
            aria-label="인스타그램"
          >
            <div className="w-[26px] h-[26px] rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" fill="white"/>
              </svg>
            </div>
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-800 text-white text-sm rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              인스타그램
            </span>
          </a>

          {/* TOP 버튼 */}
          <AnimatePresence>
            {showTopButton && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                onClick={scrollToTop}
                className="relative group flex flex-col items-center justify-center gap-0.5"
                aria-label="맨 위로 이동"
              >
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 8.91667L9 1L1 8.91667M17 17L9 9.08333L1 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span
                  className="text-[12px] text-white font-light leading-none"
                  style={{ fontFamily: 'Pretendard, -apple-system, BlinkMacSystemFont, sans-serif' }}
                >
                  TOP
                </span>
                <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-800 text-white text-sm rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  맨 위로
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default FloatingActionButtons;