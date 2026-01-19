import Button from "./ui/Button";
import "./Banner.scss";
import Typography from "./ui/Typography";
import pic1 from '../assets/pics/1.jpg'; 

const Banner = () => {
    return (
        <section className="banner-section">
            <div className="container">
                <div className="banner-wrapper">
                    <div className="banner">
                        <div className="banner-content">
                            <div className="banner-content__text">
                                <Typography variant="h1" color="light">
                                    Create and Sell NFTs
                                </Typography>
                                <Typography variant="body-lg" color="gray">
                                    World's Largest NFT Place
                                </Typography>
                            </div>
                            <div className="banner-buttons">
                                <Button variant="primary" darkBg>
                                    Explore More
                                </Button>
                                <Button variant="outline" darkBg>
                                    Sell Artwork
                                </Button>
                            </div>
                        </div>
                        <div className="banner-image-wrapper desktop-image">
                            <img src={pic1} />
                        </div>
                    </div>
                    <div className="banner-image-wrapper mobile-image">
                        <img src={pic1} />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Banner