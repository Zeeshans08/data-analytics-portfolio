import { Code2, Link2, Mail } from 'lucide-react'

const SOCIALS = [
  { icon: Code2, href: 'https://github.com/yourusername', label: 'GitHub' },
  { icon: Link2, href: 'https://www.linkedin.com/in/zeeshan-shah-474b8a371', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:zeeshans0207@gmail.com', label: 'Email' },
]

function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 px-6 py-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-sm text-black/50 dark:text-white/50">© {new Date().getFullYear()} Zeeshan Shah. All rights reserved.</p>
        <div className="flex items-center gap-4">
          {SOCIALS.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="w-10 h-10 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-black/60 dark:text-white/60 hover:text-[#8B5CF6] transition-colors">
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer