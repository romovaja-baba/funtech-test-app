import { useState, useEffect } from 'react';
import './Header.scss';
import Button from './ui/Button';
import logoUrl from '../assets/Logo.svg';
import Typography from './ui/Typography';
import SocialLinks from './SocialLinks';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
  }, [isMenuOpen]);

  return (
    <section className={`header ${scrolled ? 'header--scrolled' : ''} ${isMenuOpen ? 'header--open' : ''}`}>
      <div className="container">
        <div className='header__inner'>
          <div className='header__left'>
            <div className="header__logo">
              <img src={logoUrl} alt="Company Logo" width={36} height={36} />
            </div>

            <nav className={`header__nav ${isMenuOpen ? 'header__nav--active' : ''}`}>
              <div className="header__nav-links">
                <Typography variant='nav'>DISCOVER</Typography>
                <Typography variant='nav'>CREATORS</Typography>
                <Typography variant='nav'>SELL</Typography>
                <Typography variant='nav'>STATS</Typography>
                <div className='header__links'>
                  <SocialLinks />
                </div>
              </div>

              <div className="header__button header__button--mobile">
                <Button variant="primary" size="medium">
                  Connect Wallet
                </Button>
              </div>
            </nav>
          </div>

          <div className="header__actions">
            <div className="header__button header__button--desktop">
              <Button variant="primary" size="medium">
                Connect Wallet
              </Button>
            </div>

            <button
              className={`header__burger ${isMenuOpen ? 'header__burger--active' : ''}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Header