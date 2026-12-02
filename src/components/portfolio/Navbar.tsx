'use client'

import { useCallback, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '/projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const scrollToElement = useCallback((id: string, behavior: ScrollBehavior = 'smooth') => {
    const element = document.getElementById(id)
    if (!element) return false

    const navOffset = window.innerWidth >= 768 ? 80 : 64
    const targetTop =
      id === 'home'
        ? 0
        : element.getBoundingClientRect().top + window.scrollY - navOffset

    window.scrollTo({
      top: Math.max(targetTop, 0),
      behavior,
    })
    setActiveSection(id)
    return true
  }, [])

  useEffect(() => {
    if (pathname !== '/') return

    const target = window.sessionStorage.getItem('pending-scroll-section')
    if (!target) return

    window.sessionStorage.removeItem('pending-scroll-section')

    const frame = window.requestAnimationFrame(() => {
      scrollToElement(target)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, scrollToElement])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      const sections = navLinks
        .filter((link) => link.href.startsWith('#'))
        .map((link) => link.href.substring(1))
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    if (!href.startsWith('#')) {
      router.push(href)
      setIsMobileMenuOpen(false)
      return
    }

    if (pathname !== '/') {
      window.sessionStorage.setItem('pending-scroll-section', href.substring(1))
      router.push('/', { scroll: false })
      setIsMobileMenuOpen(false)
      return
    }

    const id = href.substring(1)
    scrollToElement(id)
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0D0D12]/80 backdrop-blur-xl border-b border-[#00C8D8]/5 shadow-lg shadow-[#052B34]/40'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <motion.a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollToSection('#home') }}
              className="relative group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-[#006B76] via-[#00C8D8] to-[#A5F3F7] bg-clip-text text-transparent">
                &lt;Evan /&gt;
              </span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#006B76] via-[#00C8D8] to-[#A5F3F7] group-hover:w-full transition-all duration-300" />
            </motion.a>

            <div className="hidden md:flex items-center gap-0 lg:gap-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href) }}
                  className={`relative px-2 py-2 text-xs font-medium rounded-full transition-colors duration-300 lg:px-3 lg:text-sm ${
                    (link.href === '/projects' && pathname === '/projects') ||
                    (pathname === '/' && link.href.startsWith('#') && activeSection === link.href.substring(1))
                      ? 'text-[#00C8D8]'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.name}
                  {((link.href === '/projects' && pathname === '/projects') ||
                    (pathname === '/' && link.href.startsWith('#') && activeSection === link.href.substring(1))) && (
                    <motion.span
                      layoutId={`activeNav-${pathname}`}
                      className="absolute inset-0 rounded-full bg-[#00C8D8]/10 border border-[#00C8D8]/20 shadow-[0_0_20px_rgba(0,200,216,0.3)]"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </motion.a>
              ))}
              <motion.a
                href="/md_sabbir_hossain_evan_resume.pdf"
                download="Md-Sabbir-Hossain-Evan-Resume.pdf"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="ml-2 inline-flex shrink-0 items-center gap-2 rounded-md border border-[#00C8D8]/50 bg-[#00C8D8] px-3 py-2 text-xs font-bold text-[#07191B] shadow-[0_0_18px_rgba(0,200,216,0.16)] transition-colors hover:bg-[#40DFE9] lg:px-4 lg:text-sm"
              >
                <Download size={15} aria-hidden="true" />
                Download my Resume
              </motion.a>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <motion.a
                href="/md_sabbir_hossain_evan_resume.pdf"
                download="Md-Sabbir-Hossain-Evan-Resume.pdf"
                aria-label="Download my resume"
                title="Download my resume"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                className="inline-flex size-10 items-center justify-center rounded-lg border border-[#00C8D8]/35 bg-[#00C8D8]/10 text-[#00C8D8] transition-colors hover:bg-[#00C8D8]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8D8]"
              >
                <Download size={19} aria-hidden="true" />
              </motion.a>
              <motion.button
                type="button"
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex size-10 items-center justify-center rounded-lg text-gray-300 transition-colors hover:bg-white/5 hover:text-[#00C8D8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C8D8]"
              >
                {isMobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-[#052B34]/60 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute top-20 left-4 right-4 bg-[#0D0D12]/95 backdrop-blur-xl rounded-2xl border border-[#00C8D8]/10 p-6 shadow-2xl shadow-[0_0_40px_rgba(0,200,216,0.15)]"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href) }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      (link.href === '/projects' && pathname === '/projects') ||
                      (pathname === '/' && link.href.startsWith('#') && activeSection === link.href.substring(1))
                        ? 'text-[#00C8D8] bg-[#00C8D8]/10 shadow-[0_0_15px_rgba(0,200,216,0.2)]'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                  </motion.a>
                ))}
                <motion.a
                  href="/md_sabbir_hossain_evan_resume.pdf"
                  download="Md-Sabbir-Hossain-Evan-Resume.pdf"
                  onClick={() => setIsMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-[#00C8D8]/50 bg-[#00C8D8] px-4 py-3 text-sm font-bold text-[#07191B] transition-colors hover:bg-[#40DFE9]"
                >
                  <Download size={16} aria-hidden="true" />
                  Download my Resume
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
