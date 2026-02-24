import react from 'react'
import './App.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination,Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

function App() {


  return (
    <>
      <Swiper
       spaceBetween={50}
        height={300}
        modules={[Navigation, Pagination,Autoplay]}
        navigation={true}
        pagination={true}
        autoplay={true}
        slidesPerView={3}

        
    >
      <SwiperSlide>
        <img src="/image.png" alt="" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/image.png" alt="" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/image.png" alt="" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/image.png" alt="" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/image.png" alt="" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/image.png" alt="" />
      </SwiperSlide>
    </Swiper>
    </>
  )
}

export default App
