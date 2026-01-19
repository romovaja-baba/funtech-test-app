import { motion, type Variants } from 'framer-motion';
import './Main.scss';
import Button from './ui/Button';
import Typography from './ui/Typography';
import MainPictures from './MainPictures';

const stats = [
  { value: '430K+', label: 'Art Works' },
  { value: '159K+', label: 'Creators' },
  { value: '87K+', label: 'Collections' },
];

const Main = () => {
  const textItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  } as Variants;

  return (
    <section className="main">
      <div className="main__content container">
        <motion.div
          className="main__text"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                delayChildren: 0.2,
                staggerChildren: 0.15
              }
            }
          }}
          initial="hidden"
          animate="visible"
        >
          <div className='main__title'>
            <motion.div variants={textItemVariants}>
              <div className='main__preheading'>
                <span></span>
                <Typography variant='body-lg' color='gray'>
                  OVER 1M CREATORS
                </Typography>
              </div>
              <Typography variant="display">
                Discover And Create NFTs
              </Typography>
            </motion.div>

            <motion.div variants={textItemVariants}>
              <Typography color="gray">
                Discover, Create and Sell NFTs On Our Own NFT Marketplace With Over Thousands of NFTs And Get a $20 bonus.
              </Typography>
            </motion.div>
          </div>

          <motion.div className="main__actions" variants={textItemVariants}>
            <Button variant="primary" size="large">Explore More</Button>
            <Button variant="outline" size="large">Create NFT</Button>
          </motion.div>

          <motion.div className="main__stats" variants={textItemVariants}>
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <Typography variant="h1">{stat.value}</Typography>
                <Typography variant="body" color="gray">{stat.label}</Typography>
              </div>
            ))}
          </motion.div>
        </motion.div>
        <MainPictures />
      </div>
    </section>
  );
}

export default Main