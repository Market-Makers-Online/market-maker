import Link from 'next/link';
import Image from 'next/image';
import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';
import { siteHref } from '@/lib/utils';

export default function Footer({ commonProps, footerProps }: { commonProps: any, footerProps: any }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white/75">
      <div className="container py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12 [&>*]:min-w-0 [&_p]:[overflow-wrap:anywhere]">
          <div data-reveal>
            {commonProps?.logo?.url ?
              <Image className='h-[50px]'
                src={commonProps.logo.url}
                alt={commonProps.logo.alt}
                height={100}
                width={100}
              /> :
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-white">Market Makers</span>
              </div>
            }
            <p className="text-white/65 leading-relaxed text-pretty mb-6">
              {commonProps.footerDescription}
            </p>
            {commonProps.socials &&
              <div className="flex gap-4">
                {commonProps.socials.map((social: { id: string; icon: { url: string, alt: string }; href: string }) => (
                  <a
                    key={social.id}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                  >
                    <Image
                      className="w-5 h-5"
                      src={social.icon.url}
                      alt={social.icon.alt}
                      height={100}
                      width={100}
                    />
                  </a>
                ))}
              </div>
            }
          </div>

          {footerProps.quickLinks &&
            <div data-reveal>
              <h3 className="text-xl font-bold text-white mb-5">Quick Links</h3>
              <ul className="space-y-3">
                {footerProps.quickLinks.map((item: { id: string; label: string; href: string }) => (
                  <li key={item.id}>
                    <Link
                      href={siteHref(item.href)}
                      className="text-white/65 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          }

          <div data-reveal>
            <h3 className="text-xl font-bold text-white mb-5">Contact Us</h3>
            <div className="space-y-4">
              {commonProps.emails &&
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-white/50 flex-shrink-0 mt-1" />
                  <div>
                    {commonProps.emails.map((item: { id: string; email: string }) => (
                      <p key={item.id}><a href={`mailto:${item.email}`} className="text-white/65 underline-offset-4 hover:text-white hover:underline">{item.email}</a></p>
                    ))}
                  </div>
                </div>
              }
              {commonProps.mobiles &&
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-white/50 flex-shrink-0 mt-1" />
                  <div>
                    {commonProps.mobiles.map((item: { id: string; mobile: string }) => (
                      <p key={item.id}><a href={`tel:${item.mobile.replace(/[^\d+]/g, '')}`} className="figures text-white/65 underline-offset-4 hover:text-white hover:underline">{item.mobile}</a></p>
                    ))}
                  </div>
                </div>
              }
              {commonProps.address &&
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-white/50 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white/65">{commonProps.address}</p>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-center md:flex-row">
          <p className="text-sm text-white/50">
            © {currentYear} Market Makers. All rights reserved.
          </p>
          <nav className="flex flex-wrap text-sm gap-3 justify-center">
            {footerProps.policies.map((item: { id: string; label: string; href: string }) => (
              <Link
                key={item.id}
                href={siteHref(item.href)}
                className='text-white/75 hover:text-white hover:underline'
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
