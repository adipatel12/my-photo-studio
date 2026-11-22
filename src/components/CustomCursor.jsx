import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './CustomCursor.module.css';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const cursorTextRef = useRef(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check if touch device
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
      return;
    }

    const cursor = cursorRef.current;
    const cursorText = cursorTextRef.current;
    if (!cursor || !cursorText) return;

    // Quick setters for GSAP to move the cursor instantly
    const xSet = gsap.quickSetter(cursor, "x", "px");
    const ySet = gsap.quickSetter(cursor, "y", "px");

    const onMouseMove = (e) => {
      xSet(e.clientX);
      ySet(e.clientY);
    };

    const onMouseOver = (e) => {
      const target = e.target.closest('[data-cursor]');
      const link = e.target.closest('a, button');

      if (target) {
        const text = target.getAttribute('data-cursor');
        if (text) {
          cursorText.innerHTML = text;
          cursor.classList.add(styles.cursorExpandedText);
        } else {
          cursor.classList.add(styles.cursorExpanded);
        }
      } else if (link) {
        cursor.classList.add(styles.cursorExpanded);
      } else {
        cursorText.innerHTML = '';
        cursor.classList.remove(styles.cursorExpanded);
        cursor.classList.remove(styles.cursorExpandedText);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <div ref={cursorRef} className={styles.cursor}>
      <span ref={cursorTextRef} className={styles.cursorText}></span>
    </div>
  );
}
