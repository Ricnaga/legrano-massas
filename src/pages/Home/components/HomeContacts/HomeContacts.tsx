import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '@shared/components/icons/SocialIcons';
import type { ComponentType } from 'react';

type Contact = {
  icon: ComponentType<{ className?: string }>;
  source: string;
  title: string;
};

const contacts: Array<Contact> = [
  {
    icon: WhatsAppIcon,
    source: 'https://wa.me/5511910371645',
    title: '(11) 91037-1645',
  },
  {
    icon: InstagramIcon,
    source: 'https://www.instagram.com/legrano_',
    title: '@legrano_',
  },
  {
    icon: FacebookIcon,
    source: 'https://pt-br.facebook.com/legrano.culinariaartesanal',
    title: 'legrano.culinariaartesanal',
  },
];

export function HomeContacts() {
  return (
    <ul className="flex flex-col gap-3">
      {contacts.map(({ icon: Icon, source, title }) => (
        <li key={title}>
          <a
            href={source}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-ink transition-colors hover:text-primary-light"
          >
            <Icon className="size-7" />
            <span className="text-lg">{title}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
