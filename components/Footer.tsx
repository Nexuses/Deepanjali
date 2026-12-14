import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import type { IconType } from 'react-icons';
import { CONTACT } from '@/lib/contact';

const LOGO_SRC =
  'https://nexuses.s3.us-east-2.amazonaws.com/Group_9__1__1784610916350_h8av.png';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Why Us', href: '/why-us' },
  { label: 'Contact', href: '/contact' },
];

const serviceLinks = [
  { label: 'Bullion Trading', href: '/services' },
  { label: 'Assay & Refining', href: '/services' },
  { label: 'Secure Vaulting', href: '/services' },
  { label: 'Trade Now', href: '/trade-now' },
];

const policyLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms-of-use' },
  { label: 'AML Policy', href: '/aml-policy' },
];

const socialLinks: {
  type: 'instagram' | 'linkedin' | 'facebook';
  label: string;
  href: string;
  Icon: IconType;
}[] = [
  {
    type: 'instagram',
    label: 'Instagram',
    href: '/contact',
    Icon: FaInstagram,
  },
  {
    type: 'linkedin',
    label: 'LinkedIn',
    href: '/contact',
    Icon: FaLinkedinIn,
  },
  {
    type: 'facebook',
    label: 'Facebook',
    href: '/contact',
    Icon: FaFacebookF,
  },
];

function SocialIcon({
  label,
  href,
  Icon,
}: {
  label: string;
  href: string;
  Icon: IconType;
}) {
  const isExternal = href.startsWith('http');
  return (
    <a
      className="footer__social"
      href={href}
      aria-label={label}
      {...(isExternal
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {})}
    >
      <Icon aria-hidden="true" />
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__inner">
        <div className="footer__top">
          <Link className="footer__brand" href="/" aria-label="Home">
            <Image
              className="footer__logo"
              src={LOGO_SRC}
              alt="Dipanjali Gold Trading"
              width={274}
              height={213}
              priority={false}
            />
          </Link>

          <nav className="footer__nav" aria-label="Footer">
            {navLinks.map((link) => (
              <Link key={link.label} className="footer__nav-link" href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="footer__col">
            <h3 className="footer__heading">Services</h3>
            <ul className="footer__list">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Contact</h3>
            <address className="footer__address">
              {CONTACT.addressLines.map((line, i) => (
                <span key={line}>
                  {i > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </address>
            <a className="footer__contact-link" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            <a className="footer__contact-link" href={`tel:${CONTACT.phoneTel}`}>
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Dipanjali Gold Trading. All rights
            reserved.
          </p>

          <div className="footer__socials">
            {socialLinks.map((social) => (
              <SocialIcon
                key={social.type}
                label={social.label}
                href={social.href}
                Icon={social.Icon}
              />
            ))}
          </div>

          <nav className="footer__policies" aria-label="Legal">
            {policyLinks.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
