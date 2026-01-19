import './Footer.scss';
import logoUrl from '../assets/LogoWhite.svg';
import Typography from './ui/Typography';
import SocialLinks from './SocialLinks';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__logo">
            <img
              src={logoUrl}
              width={65}
              height={65}
              className="footer__logo-image"
            />
            <Typography variant='h3' color='light'>DiveSea</Typography>
          </div>

          <nav className="footer__nav">
            <Typography variant='footer' color='light'>Privacy Policy</Typography>
            <Typography variant='footer' color='light'>Term & Conditions</Typography>
            <Typography variant='footer' color='light'>About Us</Typography>
            <Typography variant='footer' color='light'>Contact</Typography>
          </nav>
        </div>

        <div className="footer__bottom">
          <Typography variant='timer' color='light' className="footer__copyright">
            © 2023 DiveSea. All rights reserved
          </Typography>

          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}

export default Footer