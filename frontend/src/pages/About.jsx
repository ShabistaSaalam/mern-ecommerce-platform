import React from 'react'
import Title from '../components/Title'
import {assets} from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'
const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={' US'}/>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px] h-88 border' src={assets.about_img}/>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Forever started as a simple idea—to create an online space where quality and meaning come together in every product offered.</p>
          <p>Born from late nights and big dreams, Forever grew into a trusted destination shaped by creativity, care, and connection.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission is to simplify online shopping by offering high-quality products at fair prices, backed by dependable service. We aim to create a trusted shopping experience that combines convenience, value, and customer care.</p>
        </div>
      </div>
      <div className='text-2xl py-4'>
        <Title text1={'WHY '} text2={'CHOOSE US'}/>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20 gap-4'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance</b>
          <p className='text-gray-600'>Every product we offer goes through strict quality checks to ensure durability, reliability, and satisfaction with every purchase.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience</b>
          <p className='text-gray-600'>We make shopping simple and stress-free, with a user-friendly interface, secure payments, and fast, reliable delivery.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service</b>
          <p className='text-gray-600'>Our support team is here to help—friendly, responsive, and committed to resolving your queries with care and efficiency.</p>
        </div>
      </div>
      <NewsLetterBox/>
    </div>
  )
}

export default About