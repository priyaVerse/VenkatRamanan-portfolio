
import {
  Mail,
  Phone,
  Linkedin,
  FileText,
  FolderOpen,
  Link2,
  Globe,
} from 'lucide-react';

import type { ReactNode } from 'react';
import { profile } from '../data/profile';

const iconMap: Record<string, ReactNode> = {
  Mail: <Mail size={18} />,
  Phone: <Phone size={18} />,
  Linkedin: <Linkedin size={18} />,
  FileText: <FileText size={18} />,
  FolderOpen: <FolderOpen size={18} />,
  Link2: <Link2 size={18} />,
  Globe: <Globe size={18} />,
};

interface RowProps {
  title: string;
  url: string;
  icon: string;
}

function Row({ title, url, icon }: RowProps) {
  const filled = url.trim().length > 0;
  const isExternal = url.startsWith('https://') || url.startsWith('http://');
  const displayValue = url
    .replace(/^mailto:/, '')
    .replace(/^tel:/, '')
    .replace(/^https?:\/\/(www\.)?/, '');

  return (
    <li className="grid grid-cols-[28px_120px_1fr] items-center gap-3 border-t border-line py-5">
      <span className="text-clay" aria-hidden>
        {iconMap[icon] ?? <Link2 size={18} />}
      </span>

      <span className="label text-muted">{title}</span>

      {filled ? (
        <a
          href={url}
          {...(isExternal
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
          className="break-all text-base font-medium text-ink underline-offset-4 hover:text-clay hover:underline md:text-lg"
        >
          {displayValue}
        </a>
      ) : (
        <span className="text-base text-muted/80 md:text-lg">
          To be added
        </span>
      )}
    </li>
  );
}

export default function ContactInfo() {
  return (
    <ul className="border-b border-line">
      {profile.contactLinks.map((item, index) => (
        <Row
          key={`${item.title}-${index}`}
          title={item.title}
          url={item.url}
          icon={item.icon}
        />
      ))}
    </ul>
  );
}
