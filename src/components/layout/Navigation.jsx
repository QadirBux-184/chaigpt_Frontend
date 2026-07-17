import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NAV_LINKS } from '../../data/constants';

export default function Navigation({ className = '', onLinkClick }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleClick = (link, e) => {
    if (link.hash) {
      e.preventDefault();
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
    onLinkClick?.();
  };

  return (
    <nav className={className} aria-label="Main navigation">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.label}
          to={link.hash ? link.hash : link.to}
          onClick={(e) => handleClick(link, e)}
          className="relative font-medium text-cafe-secondary dark:text-white hover:text-cafe-primary dark:hover:text-dark-primary transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-cafe-primary dark:after:bg-dark-primary after:transition-all after:duration-300 hover:after:w-full"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
