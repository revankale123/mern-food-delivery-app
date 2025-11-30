import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";

import "./Header.css";
import { food_list } from "../../assets/assets";

const Header = () => {
  return (
    <div className="header">

      {/* TOP HEADER CONTENT */}
      <div className="header-contents">
        <h2>Order your favourite food here</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button
  onClick={() => {
    const section = document.getElementById("explore-menu");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }}
>
  View Menu
</button>
      </div>

      {/* FOOD CARDS CAROUSEL BELOW */}
      <div className="header-carousel">
        <Swiper
          slidesPerView={3}
          spaceBetween={20}
          autoplay={{ delay: 1200 }}
          loop={true}
          modules={[Autoplay]}
        >
          {food_list.slice(0, 12).map((food) => (
            <SwiperSlide key={food._id}>
              <div className="food-card">
                <img src={food.image} alt={food.name} />
                <div className="food-text">{food.name}</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </div>
  );
};

export default Header;
