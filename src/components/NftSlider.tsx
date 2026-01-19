import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { Navigation } from 'swiper/modules';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNfts } from '../features/nfts/nftsSlice';
import type { NftItem } from '../features/nfts/nftsSlice';
import type { RootState, AppDispatch } from '../app/store';
import Button from './ui/Button';
import ethIcon from '../assets/eth-icon.svg';
import './NftSlider.scss';
import 'swiper/css';
import Typography from './ui/Typography';

import pic1 from '../assets/pics/1.jpg';
import pic2 from '../assets/pics/2.jpg';
import pic3 from '../assets/pics/3.jpg';
import pic4 from '../assets/pics/4.jpg';
import pic5 from '../assets/pics/5.jpg';

const LOCAL_IMAGES = [pic1, pic2, pic3, pic4, pic5];

function getRandomImage(): string {
  const randomIndex = Math.floor(Math.random() * LOCAL_IMAGES.length);
  return LOCAL_IMAGES[randomIndex];
}

function getRandomBid(): string {
  return (0.05 + Math.random() * 4.95).toFixed(2);
}

function getRandomEndDate(): Date {
  const now = new Date();
  const randomMs = (1000 * 60 * 60) + Math.random() * (1000 * 60 * 60 * 23);
  const futureDate = new Date(now.getTime() + randomMs);
  return futureDate;
}

interface TimerBadgeProps {
  endDate: Date;
}

const TimerBadge = ({ endDate }: TimerBadgeProps) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = endDate.getTime() - now;

      if (distance < 0) {
        setTimeLeft('00h 00m 00s');
        return;
      }

      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      const h = hours.toString().padStart(2, '0');
      const m = minutes.toString().padStart(2, '0');
      const s = seconds.toString().padStart(2, '0');

      setTimeLeft(`${h}h ${m}m ${s}s`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [endDate]);

  return (
    <div className="nft-card__timer-badge">
      <Typography variant='timer' color='light'>{timeLeft}</Typography>
    </div>
  );
}

const NftSlider = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector((s: RootState) => s.nfts);
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    dispatch(fetchNfts());
  }, [dispatch]);

  if (loading) {
    return <Typography variant='h2'>Loading...</Typography>;
  }

  if (error) {
    return <Typography variant='h2'>Error: {error}</Typography>;
  }

  const nfts = items.length > 0 ? items.slice(0, 12) : [];

  return (
    <section className="nft-slider">
      <div className="nft-slider__container">
        <Typography variant='h1' className='nft-slider__title' color='gray'>Weekly - Top NFT</Typography>
        <div className="nft-slider__wrapper">
          <Swiper
            modules={[Navigation]}
            spaceBetween={32}
            centeredSlides={true}
            loop={true}
            slidesPerView='auto'
            onSwiper={(s) => swiperRef.current = s}
            className="nft-slider__swiper"
            navigation={false}
            grabCursor={true}
          >
            {nfts.map((nft: NftItem) => {
              const endDate = getRandomEndDate();
              return (
                <SwiperSlide key={nft.id}>
                  <div className="nft-card">
                    <div className="nft-card__image">
                      <img
                        src={getRandomImage()}
                        alt={nft.name}
                        loading="lazy"
                      />
                      <TimerBadge endDate={endDate} />
                    </div>

                    <div className="nft-card__content">
                      <Typography variant='h3'>{nft.name}</Typography>
                      <div className="nft-card__bottom">
                        <div className="nft-card__bid">
                          <Typography variant='timer' color='gray'>Current bid</Typography>
                          <Typography variant='timer' className='nft-card__bid-value'>
                            <img
                              src={ethIcon}
                              alt="ETH"
                              className="nft-card__eth-icon"
                              width={22}
                              height={22}
                            />
                            {getRandomBid()}
                          </Typography>
                        </div>
                        <Button
                          variant="primary"
                          size="small"
                        >
                          Place bid
                        </Button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        <div className="nft-slider__nav">
          <button
            type="button"
            className="nft-slider__nav-button nft-slider__nav-button--prev"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous slide"
          >
            ←
          </button>
          <div className="nft-slider__nav-divider" />
          <button
            type="button"
            className="nft-slider__nav-button nft-slider__nav-button--next"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next slide"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}

export default NftSlider