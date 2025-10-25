import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import slide1 from "../assets/slide1.jpg";
import slide2 from "../assets/slide2.jpg";
import slide3 from "../assets/slide3.jpg";
import { FreeMode, Navigation, Thumbs, Autoplay } from "swiper/modules";
import { Slide, Zoom } from "react-awesome-reveal";
const Banner = () => {
  return (
    <>
      <title>Toys || Home</title>
      <Swiper
        style={{
          "--swiper-navigation-color": "#fff",
          "--swiper-pagination-color": "#fff",
        }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        loop={true}
        speed={1200}
        spaceBetween={10}
        navigation={true}
        modules={[FreeMode, Navigation, Thumbs, Autoplay]}
        className="w-full h-[calc(100vh-64px)]"
      >
        <SwiperSlide>
          <div
            className="h-full bg-cover bg-center flex items-center justify-center relative"
            style={{
              backgroundImage: `url(${slide1})`,
            }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
            <Slide direction="up">
              <Zoom duration={1000} delay={300}>
                <div className="text-center space-y-4 text-white">
                  <h1 className="text-2xl md:text-5xl font-bold">
                    Explore the Magic of Toys
                  </h1>
                  <p className="text-lg">
                    Find joy and learning with our premium collection of
                    creative toys.
                  </p>
                  <button className="bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-full text-white font-semibold transition">
                    Shop Now
                  </button>
                </div>
              </Zoom>
            </Slide>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            className="h-full bg-cover bg-center flex items-center justify-center relative"
            style={{
              backgroundImage: `url(${slide2})`,
            }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
            <Slide direction="up">
              <Zoom duration={1000} delay={300}>
                <div className="z-10 text-center space-y-4 text-white">
                  <h1 className="text-2xl md:text-5xl font-bold">
                    Build Dreams with Lego
                  </h1>
                  <p className="text-lg">
                    Boost creativity and fun with our exciting building sets!
                  </p>
                  <button className="bg-yellow-500 hover:bg-yellow-600 px-6 py-3 rounded-full text-white font-semibold transition">
                    Explore Collection
                  </button>
                </div>
              </Zoom>
            </Slide>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            className="h-full bg-cover bg-center flex items-center justify-center relative"
            style={{
              backgroundImage: `url(${slide3})`,
            }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
            <Slide direction="up">
              <Zoom duration={1000} delay={300}>
                <div className="space-y-4 text-center text-white">
                  <h1 className="text-2xl md:text-5xl font-bold">
                    Adventures Await
                  </h1>
                  <p className="text-lg">
                    From cars to dolls discover the toys that make playtime
                    magical.
                  </p>
                  <button className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-full text-white font-semibold transition">
                    Discover Now
                  </button>
                </div>
              </Zoom>
            </Slide>
          </div>
        </SwiperSlide>
      </Swiper>
    </>
  );
};

export default Banner;
