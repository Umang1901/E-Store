"use client"
import React, { useState, useEffect } from 'react'
import styles from "@/styles/Home/hero.module.css"
import Image from 'next/image'

const images = [
    'https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692941008275-headphone3.jpg',
    'https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692947383286-714WUJlhbLS._SL1500_.jpg',
    'https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1692255251854-xbox.jpg',
    'https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1691057474498-earphone.jpg',
    'https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1691057718636-headphone5.jpg',
    'https://storage.googleapis.com/fir-auth-1c3bc.appspot.com/1694100438525-51Prg4Smx-L._SL1500_.jpg'
];

export default function Slider() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide(
                (currentSlide) =>
                currentSlide === images.length - 1 ? 0 : currentSlide + 1
            );
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={styles.imageSection}>
            <div className={styles.slider}>
                {images.map((image, index) => (
                    <Image
                        key={"Slide" + index}
                        src={image}
                        alt={"Slide" + index}
                        className={`${styles.slide} ${currentSlide === index ? styles.active : ""}`}
                        fill
                    />
                ))}
            </div>
        </div>
    );
}