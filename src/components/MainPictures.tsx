
import { useMemo } from 'react';
import arrowImg from '../assets/Arrow.svg';
import pic1 from '../assets/pics/1.jpg';
import pic2 from '../assets/pics/2.jpg';
import pic3 from '../assets/pics/3.jpg';
import pic4 from '../assets/pics/4.jpg';
import pic5 from '../assets/pics/5.jpg';
import { motion, type Variants } from 'framer-motion';
import "./Main.scss"

const IMAGES = [pic1, pic2, pic3, pic4, pic5];

const MainPictures = () => {
    const [imageLeft, imageRight] = useMemo(() => {
        const shuffled = [...IMAGES].sort(() => 0.5 - Math.random());
        return [shuffled[0], shuffled[1]];
    }, []);

    const imageVariants = {
        hidden: { x: 200, opacity: 0 },
        visible: (custom: number) => ({
            x: 0,
            opacity: 1,
            transition: { delay: custom, duration: 0.8, ease: "easeOut" }
        })
    } as Variants;

    const arrowVariants = {
        hidden: { opacity: 0, scale: 0, rotate: -45, x: -250, y: 50 },
        visible: {
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: { delay: 1.2, duration: 0.6, type: "spring" }
        }
    } as Variants;
    return (
        <div className="main__visual">
            <motion.div
                className="main__img-wrapper main__img--left"
                initial="hidden"
                animate="visible"
                custom={0.3}
                variants={imageVariants}
            >
                <img src={imageLeft} alt="" className="img-shadow" aria-hidden="true" />
                <img src={imageLeft} alt="NFT 1" className="img-main" />
            </motion.div>

            <motion.div
                className="main__arrow-container"
                initial="hidden"
                animate="visible"
                variants={arrowVariants}
            >
                <img src={arrowImg} alt="arrow" className="main__arrow-svg" />
            </motion.div>

            <motion.div
                className="main__img-wrapper main__img--right"
                initial="hidden"
                animate="visible"
                custom={0.5}
                variants={imageVariants}
            >
                <img src={imageRight} alt="" className="img-shadow" aria-hidden="true" />
                <img src={imageRight} alt="NFT 2" className="img-main" />
            </motion.div>
        </div>
    )
}

export default MainPictures;