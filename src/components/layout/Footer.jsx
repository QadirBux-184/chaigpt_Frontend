import { Link } from 'react-router-dom';
import { GiCoffeeCup } from 'react-icons/gi';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import { MdPhone, MdEmail } from 'react-icons/md';
import { CAFE_INFO } from '../../data/constants';

export default function Footer() {
  return (
    <footer className="bg-cafe-secondary dark:bg-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <GiCoffeeCup className="text-3xl text-cafe-primary dark:text-dark-primary" />
            <span className="font-heading text-2xl font-bold">ChaiGPT Café</span>
          </div>
          <p className="text-white/70 mb-1">Great Food, Warm Atmosphere</p>
          <p className="text-white/70">Made With Love <span className="text-red-400">❤️</span></p>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-white/70">
            <li><a href="#about" className="hover:text-cafe-primary dark:hover:text-dark-primary transition-colors">About</a></li>
            <li><a href="#menu" className="hover:text-cafe-primary dark:hover:text-dark-primary transition-colors">Menu</a></li>
            <li><a href="#reservation" className="hover:text-cafe-primary dark:hover:text-dark-primary transition-colors">Reservation</a></li>
            <li><Link to="/dashboard" className="hover:text-cafe-primary dark:hover:text-dark-primary transition-colors">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Contact</h4>
          <p className="flex items-center gap-2 text-white/70 mb-2"><MdPhone /> {CAFE_INFO.phone}</p>
          <p className="flex items-center gap-2 text-white/70 mb-4"><MdEmail /> {CAFE_INFO.email}</p>
          <div className="flex gap-3">
            {[
              { Icon: FaFacebookF, url: CAFE_INFO.social.facebook, label: 'Facebook' },
              { Icon: FaInstagram, url: CAFE_INFO.social.instagram, label: 'Instagram' },
              { Icon: FaTwitter, url: CAFE_INFO.social.twitter, label: 'Twitter' },
            ].map(({ Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-cafe-primary dark:hover:bg-dark-primary transition-colors"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-white/10 text-center text-white/50 text-sm">
        Copyright © 2026 ChaiGPT Café. All rights reserved.
      </div>
    </footer>
  );
}
