import React from 'react'
import { Fade } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css'

const fadeImages = [
    {
      url: 'https://mclaren.scene7.com/is/image/mclaren/07_GT_Front_34_Dynamic-1:crop-16x9?wid=1920&hei=1080',
      caption: 'First Slide'
    },
    {
      url: 'https://img.freepik.com/photos-gratuite/voiture-luxe-garee-autoroute-phare-illumine-au-coucher-du-soleil_181624-60607.jpg',
      caption: 'Second Slide'
    },
    {
      url: 'https://img.freepik.com/premium-photo/red-car-with-word-back_1273914-31853.jpg',
      caption: 'Third Slide'
    },
  ];
  
const Hero = () => {
  return (
    <div className="slide-container h-1/5">
    <Fade>
      {fadeImages.map((fadeImage, index) => (
        <div key={index}>
          <img  className='w-[90%] mx-auto h-sm h-100 object-contain md:object-cover' src={fadeImage.url} />
  
        </div>
      ))}
    </Fade>
  </div>


  )
}

export default Hero