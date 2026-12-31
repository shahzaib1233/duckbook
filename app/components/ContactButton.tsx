import Link from 'next/link';
import { CONTACT_PAGE_HREF } from '../config/constants';

interface ContactButtonProps {
  text: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const SIZE_CLASSES = {
  sm: 'text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-2',
  md: 'text-sm sm:text-base px-4 sm:px-6 py-1 sm:py-2',
  lg: 'text-base sm:text-lg px-6 sm:px-8 py-2 sm:py-3',
};

const ContactButton = ({ text, className = '', size = 'md', fullWidth = false }: ContactButtonProps) => (
  <Link
    href={CONTACT_PAGE_HREF}
    className={`bg-[#FFBE02] hover:bg-yellow-500 text-black font-semibold rounded-full transition-colors duration-300 shadow-lg hover-lift smooth-transition flex items-center justify-center ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : 'w-auto'} ${className}`}
  >
    {text}
  </Link>
);

export default ContactButton;
