import type { ComponentType } from 'react';
import { Mail, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../ui/BrandIcons';

interface ContactIconsProps {
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
  };
}

interface ContactLinkProps {
  href: string;
  icon: ComponentType<{ className?: string }>;
  tooltip: string;
  colorClass?: string;
}

function ContactLink({ href, icon: Icon, tooltip, colorClass = 'hover:text-blue-600' }: ContactLinkProps) {
  const isExternal = href.startsWith('http');

  return (
    <div className="relative group/item">
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        aria-label={tooltip}
        className={`${colorClass} transition-colors duration-300`}
      >
        <Icon className="w-[1em] h-[1em]" />
      </a>
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover/item:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap bg-stone-800 text-white text-[11px] py-1.5 px-3 rounded shadow-xl translate-y-2 group-hover/item:translate-y-0">
        {tooltip}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-stone-800"></div>
      </div>
    </div>
  );
}

export function ContactIcons({ contact }: ContactIconsProps) {
  return (
    <div className="flex space-x-6 text-2xl text-stone-700 items-center">
      <ContactLink href={`mailto:${contact.email}`} icon={Mail} tooltip={contact.email} />
      <ContactLink href={`tel:${contact.phone}`} icon={Phone} tooltip={contact.phone} />
      <ContactLink
        href={contact.github}
        icon={GithubIcon}
        tooltip="GitHub / Shuan0402"
        colorClass="hover:text-stone-900"
      />
      <ContactLink
        href={contact.linkedin}
        icon={LinkedinIcon}
        tooltip="LinkedIn / 穎宣 何"
        colorClass="hover:text-[#0077b5]"
      />
    </div>
  );
}
