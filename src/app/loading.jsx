import React from 'react'
import styles from '@/styles/loading.module.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode } from '@fortawesome/free-solid-svg-icons';

export default function Loading() {
  return (
    <div>
      <div className={styles.splashScreen}>
        <div className={styles.splashLogo}>
          <FontAwesomeIcon icon={faCode} spin size="3x" />
        </div>
        <div className={styles.splashTextContainer}>
          <p id="splashText" className={styles.splashText}>Loading </p>
        </div>

        <div className='absolute top-[60%] left-[49%]  '>
            <div className={`${styles.loader}  `}></div>
            <div className={`${styles.loader1}`}></div>
        </div>

      </div>
    </div>
  )
}
