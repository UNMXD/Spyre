"use strict";
/* Spyre screen, input, animation and sound. Needs js/engine.js loaded first. */
if (typeof document !== "undefined") {
  /* Classic silhouette pieces on a base, no tile around them: White is
     white fill with a black outline, Black is solid black, and engraved
     detail flips to the opposite tone. Shapes are Helmfall's own, not chess
     pieces: spiral crown, crenellated Wall, winged Gargoyle perched on
     the corners, arrowhead Spear, plain-shield Templar, bow Birdsong,
     sword-visor helm Vanguard. */
  var DETAIL = ' fill="none" stroke="var(--detail)" stroke-width="1.6"/>';
  var ICONS = {
    /* Birdsong: a hooded archer in side view, holding an upright bow out
       in front, not shooting. Nothing in it points at a target, so it
       never looks like it's aiming the wrong way. Stands on a base. */
    archer:
      '<path d="M12.2 13.2 C9.8 18.6 9.2 24.4 10 30.6 H21.6 C21.6 25 20.6 19 18.2 13.8 Z"/>' +
      '<path d="M10.4 10.8 C10.4 6.6 12.8 4.2 15.6 4.4 C18.2 4.6 19.4 6.8 18.8 9.2 L17.2 9.8 C17.4 12 16.2 13.6 14.2 13.6 C12 13.6 10.4 12.8 10.4 10.8 Z"/>' +
      '<path d="M16.6 16 L26.4 13.4" stroke-width="2.6"/>' +
      '<path d="M25.4 2.6 C32.8 8.4 32.8 21.6 25.4 27.4" fill="none" stroke-width="2.6"/>' +
      '<path d="M25.4 2.6 L25.4 27.4" fill="none" stroke-width="0.9"/>' +
      '<path d="M19.8 16.6 L19.8 30.6" fill="none" stroke="var(--detail)" stroke-width="1.2"/>',
    /* Gargoyle: a winged statue perched on the corner squares, like a
       rook on a tower corner. Scalloped bat wings raised behind a
       crouching body, horned head, haunches at the base. Same icon
       serves both colors (fill/line variables) and the setup palette. */
    /* Gargoyle: always in flight. No base: wings beating, legs and tail
       dangling below. */
    gargoyle:
      '<g class="gw gwL"><g transform="translate(16 18) scale(0.74) translate(-17.5 -18)"><path d="M17.5 17 C13 9.5 8 5.5 3 4 C4.6 7.6 4.8 10.4 3.8 13.2 ' +
      'C6 13.4 7.4 14.6 8.2 16.6 C6.6 18.4 6.2 20.6 7 23 C10 25.6 14 26 17.5 24.6 Z"/>' +
      '<path d="M16 18 C12 13 8.5 9.5 5 7 M16.5 22 C12.5 20 9.5 18 7.5 15.5"' + DETAIL + '</g></g>' +
      '<g class="gw gwR"><g transform="translate(24 18) scale(0.74) translate(-22.5 -18)"><path d="M22.5 17 C27 9.5 32 5.5 37 4 C35.4 7.6 35.2 10.4 36.2 13.2 ' +
      'C34 13.4 32.6 14.6 31.8 16.6 C33.4 18.4 33.8 20.6 33 23 C30 25.6 26 26 22.5 24.6 Z"/>' +
      '<path d="M24 18 C28 13 31.5 9.5 35 7 M23.5 22 C27.5 20 30.5 18 32.5 15.5"' + DETAIL + '</g></g>' +
      '<path d="M20 28.4 C21 31.4 23.6 33.4 27.2 32.8 L26.4 34.6 L28.8 33.2" fill="none"/>' +
      '<path d="M14.6 26.8 C14.2 29.4 13.4 31 12.2 32.4 L10.6 34.2 L13.4 33.8 L14.2 35 L15.4 33.2 C16.8 31.6 17.8 29.6 18 27.4 Z"/>' +
      '<path d="M25.4 26.8 C25.8 29.4 26.6 31 27.8 32.4 L29.4 34.2 L26.6 33.8 L25.8 35 L24.6 33.2 C23.2 31.6 22.2 29.6 22 27.4 Z"/>' +
      '<path d="M13.4 27.6 C12.2 21 14.8 16.4 20 16.4 C25.2 16.4 27.8 21 26.6 27.6 C24 30 16 30 13.4 27.6 Z"/>' +
      '<path d="M16.6 20.6 C16 23 16.2 25.4 17 27.2 M23.4 20.6 C24 23 23.8 25.4 23 27.2 M18 23.8 h4"' + DETAIL +
      '<path d="M13.8 19.6 C11.6 21 10.8 23 11.2 25 L12.6 24.2 L13 25.6 L14.4 24 Z"/>' +
      '<path d="M26.2 19.6 C28.4 21 29.2 23 28.8 25 L27.4 24.2 L27 25.6 L25.6 24 Z"/>' +
      '<path d="M15.8 9.5 L11.5 3 L18.2 6.2 Z"/>' +
      '<path d="M24.2 9.5 L28.5 3 L21.8 6.2 Z"/>' +
      '<path d="M14.8 13.5 a5.2 5.2 0 0 1 10.4 0 ' +
      'c0 3.4-2.2 5.6-5.2 5.6 s-5.2-2.2-5.2-5.6 Z"/>' +
      '<circle cx="17.8" cy="13" r="0.95" fill="var(--detail)" stroke="none"/>' +
      '<circle cx="22.2" cy="13" r="0.95" fill="var(--detail)" stroke="none"/>' +
      '<path d="M17.6 16.4 h4.8"' + DETAIL +
      '<path d="M18 16.6 l1 1.8 l1-1.8 Z" fill="var(--detail)" stroke="none"/>' +
      '<path d="M20 16.6 l1 1.8 l1-1.8 Z" fill="var(--detail)" stroke="none"/>',
    /* Templar: a plain shield with an inner rim, nothing on it. */
    highguard:
      '<path d="M20 3.4 L33.4 7.4 V17.6 C33.4 25.4 27.8 30.2 20 32.2 ' +
      'C12.2 30.2 6.6 25.4 6.6 17.6 V7.4 Z" stroke-width="2.6"/>' +
      '<path d="M20 7 L29.8 9.9 V17.6 C29.8 23.4 25.8 27 20 28.6 ' +
      'C14.2 27 10.2 23.4 10.2 17.6 V9.9 Z"' + DETAIL +
      /* His crown: his one Recall. It disappears from the shield once used. */
      '<path class="hgCrown" d="M14.6 21 V14.2 L17.4 16.9 L20 12.6 L22.6 16.9 L25.4 14.2 V21 Z" fill="var(--detail)" stroke="none"/>',
    spear:
      '<path d="M20 3.5 L27.5 15 L22.6 15 V31 h-5.2 V15 L12.5 15 Z"/>' +
      '<path d="M13 21 h14 v2.8 H13 Z"/>' +
      '<path d="M20 7.5 V18"' + DETAIL,
    /* Mage: a hooded figure holding his staff upright in front of him, the
       glowing gem right at the center of the square (his light starts there). */
    mage:
      '<path d="M20 5.2 C15.6 5.2 13.6 9.3 13.6 13.3 L11.6 31 H28.4 L26.4 13.3 C26.4 9.3 24.4 5.2 20 5.2 Z"/>' +
      '<path d="M16.6 13.4 C16.6 10.7 18.1 8.9 20 8.9 C21.9 8.9 23.4 10.7 23.4 13.4 C23.4 15.3 21.9 16.3 20 16.3 C18.1 16.3 16.6 15.3 16.6 13.4 Z" fill="var(--line)"/>' +
      '<circle cx="18.6" cy="13" r="0.95" fill="var(--mgem, #6fd0ff)" stroke="none"/><circle cx="21.4" cy="13" r="0.95" fill="var(--mgem, #6fd0ff)" stroke="none"/>' +
      '<path d="M15.4 21.6 L14.2 29.2 M24.6 21.6 L25.8 29.2"' + DETAIL +
      '<path d="M19.1 22.6 h1.8 V33.6 h-1.8 Z"/>' +
      '<path d="M16.4 24.2 C17.2 23.2 18.6 23 19.4 23.8 C19.4 25.4 18.2 26 16.9 25.6 Z M23.6 24.2 C22.8 23.2 21.4 23 20.6 23.8 C20.6 25.4 21.8 26 23.1 25.6 Z"/>' +
      '<path class="mgem" d="M20 16.9 L23 20.4 L20 23.9 L17 20.4 Z" fill="var(--mgem, #6fd0ff)" stroke-width="1.4"/>' +
      '<path d="M20 18.3 L21.3 20.4 L20 22.5" fill="none" stroke="#fff" stroke-width="0.8" stroke-opacity="0.85"/>',
    /* Wall: wide and squat, four merlons, staggered stonework. */
    /* Wall: a walking battlement. Two stubby legs and big flat feet,
       so it reads as a creature that marches where you send it. */
    wall:
      '<path d="M11.4 26 h4.2 v5.4 h-4.2 Z M24.4 26 h4.2 v5.4 h-4.2 Z"/>' +
      '<path d="M8.4 35.4 C8.4 32.6 10 31 12.4 31 H15.2 C17 31 17.8 32.8 17.8 35.4 Z"/>' +
      '<path d="M31.6 35.4 C31.6 32.6 30 31 27.6 31 H24.8 C23 31 22.2 32.8 22.2 35.4 Z"/>' +
      '<path d="M11.4 35.2 v-1.6 M14.2 35.2 v-1.6 M28.6 35.2 v-1.6 M25.8 35.2 v-1.6"' + DETAIL +
      '<path d="M5 28.4 V8.4 h5.1 v3.4 h3.2 V8.4 h5.1 v3.4 h3.2 V8.4 h5.1 v3.4 h3.2 V8.4 h5.1 V28.4 Z"/>' +
      '<path d="M5.8 16.4 h28.4 M5.8 22.4 h28.4 M12.6 12 v4.4 M27.4 12 v4.4 M20 12 v4.4 M10 16.4 v6 M20 16.4 v6 M30 16.4 v6 M15 22.4 v5.6 M25 22.4 v5.6"' +
      DETAIL,
    queen:
      '<circle cx="10" cy="11" r="2.2"/><circle cx="20" cy="7.2" r="2.4"/>' +
      '<circle cx="30" cy="11" r="2.2"/>' +
      '<path d="M10 28 L9.5 13.5 L15.5 18.5 L20 10 L24.5 18.5 L30.5 13.5 L30 28 Z"/>' +
      '<path d="M14 28 h12 v3 H14 Z"/>' +
      /* The heart-gem: a cut diamond that burns gold (Light) or violet (Dark). */
      '<path d="M20 15.2 L23.8 19.6 L20 24.4 L16.2 19.6 Z" fill="var(--gem, #fff)" stroke="var(--line)" stroke-width="1.1" class="gem"/>' +
      '<path d="M16.8 19.6 h6.4 M20 15.6 L18.4 19.6 L20 24 L21.6 19.6 Z" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="0.6"/>' +
      '<path d="M10.6 25.8 h6.6 M22.8 25.8 h6.6"' + DETAIL,
    /* Neverbourne: a hooded shade with a tattered hem; a dark hollow for a face
       and two cold, glowing eyes. */
    /* Neverbourne: Bobby's hooded ghost (vector). Body uses the side's fill,
       outline the side's line, trim the side's accent (gold Dawn, violet Dusk). */
    wraith:
      '<g stroke="none" transform="translate(1.519 3.283) scale(0.03291)"><g> <path fill="var(--line)" stroke="var(--line)" stroke-width="30" stroke-linejoin="round" d="M233.68,964.08c10.76-12.55,18.79-26.53,25.24-41.72l14.58-30.98c4.9-8.82,11.34-16.07,19.46-22.01l16.65-10.68,14.48-8.8c8.61-5.23,15.87-11.76,22.57-19.75,7.77,24.87,10.66,48.41,2.69,73.32-13.2,41.26-52.33,62.25-94.28,62.29-7.23,0-13.92-.01-21.39-1.67Z"/> <path fill="var(--wacc, #f2cd78)" d="M279.33,937.32l12.11-26.43c3.57-7.79,8.29-14.58,14.89-20.07l22.18-14.45c.51,21.2-10.31,40.43-27.8,51.87-6.55,4.15-13.05,7.65-21.39,9.09Z"/> </g> <path fill="var(--line)" stroke="var(--line)" stroke-width="30" stroke-linejoin="round" d="M1077.72,661.44v5.06c-.08,2.97-.9,5.61-2.47,7.91-18.05,24.28-42.21,45.86-69.91,60.64-28.22,15.06-56.15,21.87-87.89,24.05-7.15.49-11.3-3.44-15.42-8.55-11.03-18.82-26.17-38.27-49.46-42.94l27,30.42c9.28,9.05,2.59,28.76-10.34,29.09-27.06.69-52.49-2.57-78.2-6.02.08-.12.07-.42.06-.4-14.36,35.49-45.94,66.36-77.22,87.45-12.37,8.34-26.76-1.46-27.19-15.77l1.95-15.88c.31-5.34.19-13.32-2.46-18.05-.03-.06-.54.36-.86,1.07-22.35,66.2-67.01,124.6-132.43,152.47-29.14,11-58.51,21.56-88.11,31.68-31.44,12.02-60.95,30.81-84.11,53.88-2.64,2.48-5.89,3.76-9.75,3.86h-5.57c-8.43.15-15.4-9.37-14.31-17.39,4.5-33.07,15.79-63.65,34.51-91.35l34.22-51.62c5.1-8.73,8.99-18.12,12.26-27.66l-32.06,22.02c-11.56,5.97-24.5-3.36-23.96-16.09l6.1-27.14c6.43-30.02,0-60.86-13.56-87.98-47.76,18.62-91.59,49.55-123.69,89.19-10.46,12.05-30.17,6.64-31.71-9.69-1.55-16.41-.82-34.1,1.73-50.44,1.48-9.48,3.77-22.23,7.45-30.94.44-1.03.87-2.03,1.68-2.84-7.81,2.86-16.85,3.65-25.23,4.35-27.9,2.34-54.36-1.29-80.51-11.3-29.35-11.24-54.44-31.83-73.43-56.66-2.18-2.85-3.12-5.26-3.31-8.88v-6.07c.15-.1.35-.17.44-.66,1.58-7.99,9.22-14.35,17.71-13.24,6.39.83,12.23,1.6,18.84,1.44,41.96-1.03,78.64-18.39,110.5-44.98,18.58-15.51,34.44-33.34,49.03-52.63,11.36-15.02,21.79-30.23,31.64-46.25l22.37-36.38,24.67-38.02c7.9-12.17,16.74-23.04,26.43-33.8,15.34-17.05,33.3-30.91,54.74-40.1-27.57-28.73-40.41-65.8-33.67-105.25,3.01-19.26,9.2-37.2,17.69-54.68,13.45-27.68,28.68-50.29,47.38-74.55l13.88-18.02,15.58-20.33,18.36-20.55,10.58-9.75c16.08-14.82,40.91-28.81,63.29-29.14,25.01-.36,52.13,16.32,70.03,33.03l8.95,8.35,13.16,14.14,14.46,17.4,11.27,15.09,24.59,30.03c8.66,10.58,16.63,21.06,24.3,32.35l13.97,23.56c9.89,17.73,17.02,36.48,20.17,56.67,5.75,37.93-7.55,73.71-34.01,101.27,19.4,7.98,36.17,19.92,50.58,34.95,8.92,9.31,16.96,18.8,24.23,29.4l16.91,24.65,36.88,59.15,22.36,33.37c15.89,22.45,33.47,43.42,54.05,61.74,13.29,11.84,27.73,21.75,43.46,29.96,19.38,10.12,39.88,16.76,61.76,18.66,9.41.82,18.64,1.31,27.72-.65,10.61-2.29,20.18,3.63,21.88,14.3Z"/> <path fill="var(--wacc, #f2cd78)" d="M737.03,782.96l-1.84-1.43c-8.75-18.26-25.56-32.54-46.04-34.95-24.55-2.88-47.78,14.21-61.19,33.58l-20.22,29.56c-12.62,17.78-29.55,34.94-48.95,45.26-3.26,2.39-5.09,2.61-5.5.65,21.08-37.46,43.26-79.42,35.77-125.23.7-2.49.39-2.55-.91-.18-13.97,11.31-24,26.6-31.13,42.95l-16.41,39.65c-10.34,23.42-24.05,49.64-45.61,64.56-3.04,2.1-10.46,6.86-13.81,6.74-1.6-.06-1.87-.2-.98-1.98,26.35-44.58,17.73-97.1,2.82-143.82.36-2.5.32-2.64-.12-.42-16.16,22.89-38.85,40.36-64.41,51.58-.07.92-.16,1.53-1.29,1.59-1.99-19.25-7.46-38.04-16.09-55.52,6.83-3.66,13.39-6.29,20.47-8.75,35.97-12.5,75.29-30.13,93.62-65.46l5.3,6.86c4.23,4.6,9.86,7.75,16.34,7.71,4.06-.02,7.99-1.69,11.59-3.35l11.86-5.48c19.81-9.16,40.17-16.33,61.26-22.07,3.02-.82,5.64-1.48,8.77-1.64l4.49,32.95,2.98,15.27c5.16,19.45,20.02,30.63,37.85,38.53,10.94,4.85,21.66,9.22,33.33,12.15l47.75,11.98c-5.81,10.71-12.41,20-19.72,28.72Z"/> <path fill="var(--fill)" d="M737.03,782.96c-4.75,5.68-9.83,11.22-15.83,15.89-1.59-12.55-7.52-23.49-17.29-30.63-13.82-10.1-33.01-7.84-43.27,5.89-3.09,4.13-4.92,8.69-6.63,13.68-7.74,22.56-17.9,43.91-31.3,63.73-20.29,30.04-47.48,53.39-80.62,68.13l-45.52,17.27-55.13,20.16-13.25,6.05c-10.52,4.81-20.24,10.26-30.22,17.05,2.69-8.52,7.17-15.07,11.34-22.3l25.92-38.83c11.99-17.97,22.32-36.73,29.13-57.33,7.98-24.16,11.35-49.34,11.13-74.69l-.73-10.09c-10.77,12.86-22.57,23.28-36.26,32.05l-21.8,13.98c1.03-11.45,1.53-21.55.51-31.9l.41-2.47c26.91-11.51,48.29-28.51,65.67-52.79,6.99,21.86,14.82,52.58,14.78,74.4l-.02,11.15c-.04,22.08-6.31,42.86-17.69,62.41,28.68-9.65,49.08-46.51,60.03-73.05l14.19-34.39c7.69-18.63,18.52-35.92,35-48.51,1.96,9.3,2.27,18.22,1.66,27.44-1.62,24.63-8.01,43.62-18.25,65.8l-19.04,35.47c22.4-12.08,39.79-28.06,53.87-48.71l16.6-24.36c4.69-6.89,9.53-13.16,15.6-18.83,9.77-9.1,20.96-15.71,34.16-18.39,9.24-1.88,18.21-1,27.09,2.29,17.23,6.39,27.92,18.25,35.75,34.44Z"/> <path fill="var(--wacc2, #c38c2c)" d="M685.14,650.1l-15.16,7.39c-1.05.51-3.41.95-4.22.01l-4.24-25.62c7.51-2.81,15.14-3.26,23.09-3.01,8.08.25,15.92,2.32,22.11,7.65-4.4,6.13-14.46,10.12-21.57,13.58Z"/> <path fill="var(--wacc, #f2cd78)" d="M549.9,60.7c-.14.67-.46,1.06-1.12,1.52-12.81,8.98-24.25,19.23-35.07,30.7-18.64,19.74-33.6,42.31-45.51,66.76-14.62,29.98-25.11,67.64-22.68,100.92,2.59,35.34,15.88,66.11,39.76,92.21,9.96,10.89,21.4,20.08,34.2,27.39,37.47,21.39,73.64,9.95,110.22-7.35,1.38-.65,2.56-1.24,3.94-1.16l-32.75,21.85c13.88-1.6,27.28-4.93,40.79-8.25-9.75,7.07-20.26,12.85-31.1,18.48-10.61,5.42-20.88,10.32-32.04,14.5-24.71,9.26-48.95,10.98-75.09,10.84l-38.79-.21c-8.1-.04-15.5,1.97-23.35,3.93-19.96,5-37.64,15.3-51.83,30.1l-8.6,9.69-15.7,21.24c-9.26,12.53-17.85,24.95-25.83,38.36l-13.81,23.22c-16.63,26.61-36.11,51.02-59.06,72.3l-7.17,6.64-6.42,5.77-43,34.28c-11.02,7.99-23.05,13.62-35.81,18.55-.85-.25-.14.98.23.2l.86.35-3.65.34c-21.87,2.01-50.87-1.79-69.38-13.5,36.27-5.27,70.51-21.59,99.22-43.77,19.5-15.06,36.89-32.09,52.52-51.16,11.65-14.21,22.43-28.65,32.25-44.17l31.95-50.51c19.5-30.83,37.29-60.72,64.96-85.28,17.79-15.79,39.88-25.07,63.88-26.02,8.57-.34,16.79,2.42,25,4.89,13.49,4.07,26.88,7.07,40.64,8.82l-3.85-3.65c-12.55-9.2-25.61-17.03-38.64-25.54l-21.14-13.81c-8.36-5.46-15.46-11.89-22.55-18.94-18.54-18.41-29.36-42.51-26.22-68.94,2.48-20.85,10.35-40.47,20.13-58.92,8.78-16.57,18.24-32.37,29.48-47.42l33.3-44.59c14.35-19.21,43.18-48.01,66.82-50.63Z"/> <polygon fill="var(--wacc2, #c38c2c)" points="381.62 705.9 377.47 699.75 387.76 685.94 381.62 705.9"/> <g> <path fill="var(--fill)" d="M764.87,503.79c-12.01-21.95-22.68-44.77-37.42-64.98-14.74-20.22-34.24-38.02-58.16-45.35-11.22-3.44-22.92-4.45-34.7-4.53-2.44,1.37-4.82,2.85-7.15,4.43-36.54,22.21-76.06,36.45-119.21,34.73l-44.52-.21c-34.77,3.2-62.05,17.32-83.62,44.09-10.43,12.94-21.63,28.99-31.17,43.18-2.72,4.05-5.32,8.17-7.89,12.32-23.02,41.08-52.33,81.28-88.79,111.9l-42.95,34.24c-10.87,7.87-23.08,13.62-35.57,18.41-1.34,1.02-.86,1.51,1.45,1.49,15.03-1.38,30.01-3.42,44.64-8.01l16.99-5.33c10.45-3.28,20.14-7.53,29.78-12.68,4.86-2.6,10.24-2.47,15.08.23,9.01,5.02,10.61,16.89,3.94,25.82-5.98,8.01-10.87,16.18-15.3,25.23-7.39,15.1-13.78,30.33-17.88,47.31,20.23-18.3,42.34-32.93,66.51-44.71,6.07-2.96,11.57-5.9,16.61-10.31l12.97-13.38c21.31-24.81,43.78-59.95,58.37-89.28l11.79-23.7c6.61-14.75,13.73-28.84,21.85-42.83,5.44-9.38,11.29-17.97,18.43-26.32l-3.52,17.99-9.19,45.93c-5.7,28.48-13.31,55.97-22.77,83.4l-10.95,31.75c15.37-5.3,29.29-11.3,42.93-18.93,11.09-6.21,20.64-14.24,28.22-24.37,6.98-9.32,12.28-19.23,16.59-29.98l9.19-22.96c6.73,11.26,13.83,21.39,21.48,31.52l8.49,9.69,36.42-14.57c25.98-9.47,52.43-16.49,79.89-20.15,16.88-2.25,33.24-2.46,50.36.06l-25.71-37.94c-21.84-35.21-37.55-73.32-46.33-114.09l9.99,16.9,27.68,47.63,12.39,19.12c18.13,26.27,36.96,51.62,56.64,76.79,4.85,8.6,4.61,18.73-.06,27.35-11.5,19.93-35.23,31.01-56.64,37.92-4.92,1.59-9.18,3.9-12.98,7.77,3.95,5.02,9.03,8.49,14.74,11.32,9.37,4.64,18.97,7.84,29.12,10.91,35.94,10.85,72.61,17.89,109.92,22.04.85.3.81-.26.68-.42l-.76-.98c-8.44-10.94-13.98-24.99-10.11-38.38,2.91-10.08,11.13-17.12,21.63-18.4,9.54-1.16,18.93-.19,28.31,2.32,27.22,7.29,47.2,25.51,61.58,49.15l1.23-.15.98-.15,6.51-1.08,21.32-5.58c23.62-7.46,45.24-19.39,63.96-35.61.5-.43.26-.72.07-.73l-1.28-.02c-5.23-.66-10.41-1.52-15.53-2.58-14.58-.91-29.07-2.61-43.32-5.8-86.49-19.36-152.69-90.69-195.24-168.44Z"/> <path fill="var(--fill)" d="M674.06,323.42c24.5-39.93,18.56-91.96,1.04-135.4-3.38-8.38-7.15-16.57-11.16-24.65l-34.34-43.42c-15.32-19.37-30.29-36.09-51.18-49.53-8.06-5.19-19.81-10.69-28.53-9.72-25.7,16.85-47.74,40.95-64.68,66.82-29.17,44.55-48.81,101.01-37.79,154.27,8.24,39.82,32.86,75.21,67.3,96.76,37.34,23.37,75.29,14.55,111.52-3.13,16.69-16.83,35.46-31.86,47.81-51.99Z"/> <path fill="var(--fill)" d="M924.53,643.05c-38.14-26.83-66.17-60.67-92.26-98.88l-18.34-28.29-35.8-56.22c-13.62-21.39-33.99-47.31-54.62-61.8-14.53-10.21-31.24-16.58-48.95-18.22l-7.71-.71c-8.79,1.3-17.41,2.96-25.16,6.37-2.41,1.12-4.78,2.34-7.09,3.64,11.78.09,23.48,1.1,34.7,4.53,23.92,7.33,43.42,25.13,58.16,45.35,14.74,20.22,25.41,43.04,37.42,64.98,42.56,77.75,108.75,149.08,195.24,168.44,14.26,3.19,28.75,4.89,43.32,5.8-16.28-3.37-32-8.76-47.04-16.18-11.24-5.54-21.61-11.59-31.87-18.8Z"/> <path fill="var(--wlite, #fff)" d="M924.53,643.05c-38.14-26.83-66.17-60.67-92.26-98.88l-18.34-28.29-35.8-56.22c-13.62-21.39-33.99-47.31-54.62-61.8-14.53-10.21-31.24-16.58-48.95-18.22l-7.71-.71c-8.79,1.3-17.41,2.96-25.16,6.37-2.41,1.12-4.78,2.34-7.09,3.64,11.78.09,23.48,1.1,34.7,4.53,23.92,7.33,43.42,25.13,58.16,45.35,14.74,20.22,25.41,43.04,37.42,64.98,42.56,77.75,108.75,149.08,195.24,168.44,14.26,3.19,28.75,4.89,43.32,5.8-16.28-3.37-32-8.76-47.04-16.18-11.24-5.54-21.61-11.59-31.87-18.8Z"/> <path fill="var(--wlite, #fff)" d="M661.91,353.39c21.29-13.77,42.4-33.88,50.44-58.34,11.65-35.44-7.5-73.62-27.29-103.09l-19.97-27.14-1.15-1.46c4.01,8.08,7.78,16.27,11.16,24.65,17.53,43.44,23.46,95.47-1.04,135.4-12.35,20.13-31.13,35.17-47.81,51.99,2.47-1.21,4.94-2.46,7.4-3.74l28.26-18.29Z"/> </g> <path fill="var(--line)" d="M620.84,343.68c-19.6,17.3-47.23,26.93-73.15,23.54-22.22-2.91-42.02-12.8-57.94-28.62-13.41-13.34-24.36-29.16-31.41-46.77-5.26-13.14-4.37-23.97,2.03-36.31,12.85-24.77,39.4-40.42,65.97-47.32,33.51-8.69,69.15-3.72,98.53,14.56,16.91,10.52,33.58,28.02,36.28,48.12.72,5.39-.11,10.65-1.72,15.84-6.83,21.94-21.43,41.81-38.59,56.95Z"/> <circle fill="#fff" cx="603.46" cy="269.5" r="22.91"/> <circle fill="var(--wlite, #fff)" cx="512.87" cy="269.51" r="22.92"/></g>',
    /* Vanguard: a great helm whose visor is a sword: the crossguard is
       the eye slit (always dark, with two pale undead eyes), the blade the
       breathing slit, the hilt runs up the brow. Rivets and a neck band make it read as a helm. */
    /* Vanguard: a helm that rises into a spearhead, a T visor below,
       so it reads as the spear of the army and never as the Neverbourne. */
    infantry:
      '<path d="M20 0.8 C22.6 4.2 24.6 8 24.2 11.4 L22.6 13.2 L26.4 14.4 C28.8 15.8 29.8 18.4 29.6 21.6 L27.8 24.6 L30.4 30.6 H9.6 L12.2 24.6 L10.4 21.6 C10.2 18.4 11.2 15.8 13.6 14.4 L17.4 13.2 L15.8 11.4 C15.4 8 17.4 4.2 20 0.8 Z"/>' +
      '<path d="M20 3.6 V11.6"' + DETAIL +
      '<path d="M15.6 13.4 h8.8" stroke-width="1.4"' + DETAIL.replace(' stroke-width="1.6"', '') +
      '<path d="M12.8 17.4 h14.4 v3 h-5.4 v6.6 h-3.6 v-6.6 h-5.4 Z" fill="#000" stroke="none"/>' +
      '<path d="M11.4 27.6 h17.2 v1 h-17.2 Z" fill="var(--detail)" stroke="none"/>' +
      '<ellipse cx="16" cy="18.9" rx="1.9" ry="1" fill="#fff" stroke="none"/>' +
      '<ellipse cx="24" cy="18.9" rx="1.9" ry="1" fill="#fff" stroke="none"/>',
    /* Broth: a hulking, hunched figure, tiny head sunk between huge
       shoulders, a maul over one shoulder. */
    /* Broth: an ogre. Huge arms hanging to the ground with big fists,
       a little head sunk between the shoulders, short stubby legs. */
    brute:
      '<path d="M12.6 13.2 C7 12.6 3.2 16.8 3.2 22.6 L4 27.2 L9.8 27.2 L10.6 22.2 C10.8 19.6 12.2 18 13.8 17.4 Z"/>' +
      '<path d="M27.4 13.2 C33 12.6 36.8 16.8 36.8 22.6 L36 27.2 L30.2 27.2 L29.4 22.2 C29.2 19.6 27.8 18 26.2 17.4 Z"/>' +
      '<path d="M14.6 25.6 h4 v5.4 h-4 Z M21.4 25.6 h4 v5.4 h-4 Z"/>' +
      '<circle cx="20" cy="10.4" r="3.4"/>' +
      '<path d="M12 14.2 C14.6 11.6 25.4 11.6 28 14.2 C29.8 17.8 29.2 23.6 26.6 26.8 L13.4 26.8 C10.8 23.6 10.2 17.8 12 14.2 Z"/>' +
      '<path d="M17.5 9.3 h5 v1.7 h-5 Z" fill="#000" stroke="none"/>' +
      '<ellipse cx="18.8" cy="10.15" rx="0.8" ry="0.55" fill="#fff" stroke="none"/>' +
      '<ellipse cx="21.2" cy="10.15" rx="0.8" ry="0.55" fill="#fff" stroke="none"/>' +
      '<path d="M16 16.6 C18 18.2 22 18.2 24 16.6 M13.8 22.8 h12.4 M6.4 20.4 C7.4 19 8.6 18.4 9.8 18.4 M33.6 20.4 C32.6 19 31.4 18.4 30.2 18.4"' + DETAIL +
      '<circle cx="6.9" cy="28.2" r="3.4"/><circle cx="33.1" cy="28.2" r="3.4"/>'
  };
  function pieceSvg(type) {
    /* Every piece stands on a base except the Birdsong, which is just
       its bow and arrow. */
    var base = type === "gargoyle" || type === "wall" || type === "wraith" ? "" :
      '<path d="M12.5 30.8 h15 l2.6 4.2 H9.9 Z"/>' +
      '<path d="M11.4 33.1 h17.2"' + DETAIL;
    return '<svg viewBox="1 1 38 38" aria-hidden="true">' +
      '<g fill="var(--fill)" stroke="var(--line)" stroke-width="1.9" ' +
      'stroke-linecap="round" stroke-linejoin="round">' + ICONS[type] +
      base + "</g></svg>";
  }

  var boardEl = document.getElementById("board");
  var statusEl = document.getElementById("status");
  var hintEl = document.getElementById("hint");
  var barEls = { w: document.getElementById("barW"), b: document.getElementById("barB") };
  var clockEls = { w: document.getElementById("clockW"), b: document.getElementById("clockB") };
  var fallenEls = { w: document.getElementById("fallenW"), b: document.getElementById("fallenB") };
  var nameEls = { w: document.getElementById("nameW"), b: document.getElementById("nameB") };
  var START_COUNT = {};
  function countStart() {
    START_COUNT = {};
    BACK_ROW.concat(GUARD_ROW).forEach(function (t) { if (t) { START_COUNT[t] = (START_COUNT[t] || 0) + 1; } });
  }
  countStart();
  var FALL_ORDER = ["queen", "highguard", "archer", "gargoyle", "wraith", "mage", "spear", "wall", "infantry", "brute"];
  /* Names and avatars, for fun. You are UNMXD; the computer gets a new
     random username each game. Avatars are tiny 5x5 mirrored pixel
     patterns generated from the name, so each name always looks the
     same. */
  var PLAYER_NAME = "UNMXD";
  var BOT_NAMES = ["gravemoth", "Ashfall_92", "thornwick", "LowTide88", "vexmora",
    "cliffwalker_", "Duskhollow", "ironwren7", "Mournspire", "kestrel_vane",
    "Old_Basalt", "nightcairn", "Rook_n_Roll", "emberfall31", "Saltgrave",
    "quietcrown", "Hollow_Wyrm", "ledgebreaker"];
  var botName = BOT_NAMES[Math.floor(Math.random() * BOT_NAMES.length)];
  function avatarSvg(name, dark) {
    var h = 2166136261;
    for (var i = 0; i < name.length; i++) { h ^= name.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    var fg = dark ? "#fff" : "#000", bg = dark ? "#000" : "#fff";
    var rects = "";
    for (var y = 0; y < 5; y++) {
      for (var x = 0; x < 3; x++) {
        if ((h >>> (y * 3 + x)) & 1) {
          rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
          if (x < 2) { rects += '<rect x="' + (4 - x) + '" y="' + y + '" width="1" height="1"/>'; }
        }
      }
    }
    return '<svg viewBox="-0.5 -0.5 6 6" width="100%" height="100%" aria-hidden="true">' +
      '<rect x="-0.5" y="-0.5" width="6" height="6" fill="' + bg + '"/><g fill="' + fg + '">' +
      rects + "</g></svg>";
  }
  var barCache = {};
  /* The one accent color in the game: shot lines. Swap here to taste. */
  var SHOT_COLOR = "#d62b2b", PUSH_COLOR = "#6fd0ff"; /* red = attack, light blue = friendly push */
  var arcLayer = null, arcKey = "";
  /* Mage protection: wisps of white light flow from each active Mage to the
     allies he's shielding from stone (the 4 squares straight beside him).
     Brighter, with more motes, when he's actively saving one from the Neverbourne. */
  var wardLayer = null, wardKey = "";
  /* The Neverbourne's gaze: a tendril of pale stone-mist from each Neverbourne to every
     piece it is holding in stone, so you can see who froze whom. The mist
     takes the Neverbourne's side color at its root. */
  var gazeLayer = null, gazeKey = "";
  function renderGaze() {
    if (!gazeLayer) { return; }
    var links = [];
    if (board && !setupMode) {
      for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) {
        var q = board[r][c];
        if (!q || !haunted(board, r, c, q.color)) { continue; }
        for (var i = 0; i < 4; i++) {
          var wr = r + [1, -1, 0, 0][i], wc = c + [0, 0, 1, -1][i];
          var w = inside(wr, wc) && board[wr][wc];
          if (w && w.type === "wraith" && w.color !== q.color && !w.pinned) { links.push({ wr: wr, wc: wc, r: r, c: c, col: w.color }); }
        }
      } }
    }
    /* Repelled gazes: the Neverbourne staring at a piece its Mage protects. The gaze
       reaches out, breaks on a bright shield arc and throws sparks. */
    var rep = [];
    if (board && !setupMode) {
      for (var rr = 0; rr < 9; rr++) { for (var rc = 0; rc < 9; rc++) {
        var rq = board[rr][rc];
        if (!rq || rq.type === "wraith" || rq.type === "queen" || rq.type === "mage" || rq.type === "wall") { continue; }
        if (!mageWard(board, rr, rc)) { continue; }
        for (var ri = 0; ri < 4; ri++) {
          var xr = rr + [1, -1, 0, 0][ri], xc = rc + [0, 0, 1, -1][ri], xw = inside(xr, xc) && board[xr][xc];
          if (xw && xw.type === "wraith" && xw.color !== rq.color && !xw.pinned) { rep.push({ wr: xr, wc: xc, r: rr, c: rc, col: xw.color }); }
        }
      } }
    }
    var key = links.map(function (l) { return "" + l.wr + l.wc + l.r + l.c; }).join("|") + "/" + rep.map(function (l) { return "" + l.wr + l.wc + l.r + l.c; }).join("|");
    if (key === gazeKey) { return; }
    gazeKey = key;
    var S = 100 / 9, html = "";
    links.forEach(function (l, k) {
      var dx = l.c - l.wc, dy = l.r - l.wr; /* unit step from Neverbourne to victim */
      var x0 = (l.wc + 0.5 + dx * 0.22) * S, y0 = (l.wr + 0.5 + dy * 0.22) * S;
      var x1 = (l.c + 0.5 - dx * 0.18) * S, y1 = (l.r + 0.5 - dy * 0.18) * S;
      var nx = -dy * 1.1, ny = dx * 1.1, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      var d1 = "M" + x0.toFixed(2) + " " + y0.toFixed(2) + " Q" + (mx + nx).toFixed(2) + " " + (my + ny).toFixed(2) + " " + x1.toFixed(2) + " " + y1.toFixed(2);
      var d2 = "M" + x0.toFixed(2) + " " + y0.toFixed(2) + " Q" + (mx - nx).toFixed(2) + " " + (my - ny).toFixed(2) + " " + x1.toFixed(2) + " " + y1.toFixed(2);
      var root = l.col === "w" ? "#fff6d8" : "#b68cff";
      html += '<path class="gzMist" d="' + d1 + '"/><path class="gzMist" d="' + d2 + '" style="animation-delay:-0.9s"/>' +
        '<path class="gzCore" d="' + d1 + '"/><path class="gzCore" d="' + d2 + '" style="animation-delay:-0.6s"/>' +
        '<circle class="gzRoot" cx="' + x0.toFixed(2) + '" cy="' + y0.toFixed(2) + '" r="1.3" fill="' + root + '"/>' +
        '<circle class="gzMote" r="0.45"><animateMotion dur="1.4s" begin="' + (-k * 0.37).toFixed(2) + 's" repeatCount="indefinite" path="' + d1 + '"/></circle>' +
        '<circle class="gzMote" r="0.45"><animateMotion dur="1.7s" begin="' + (-k * 0.51 - 0.8).toFixed(2) + 's" repeatCount="indefinite" path="' + d2 + '"/></circle>';
    });
    rep = []; /* Dec 21: arcs and sparks were confusing; a shield badge on the piece shows it instead */
    rep.forEach(function (l, k) {
      var dx = l.c - l.wc, dy = l.r - l.wr;
      var x0 = (l.wc + 0.5 + dx * 0.22) * S, y0 = (l.wr + 0.5 + dy * 0.22) * S;
      var xs = (l.c + 0.5 - dx * 0.47) * S, ys = (l.r + 0.5 - dy * 0.47) * S; /* where it breaks: the edge of the square */
      var nx = -dy, ny = dx, mx = (x0 + xs) / 2, my = (y0 + ys) / 2;
      var d1 = "M" + x0.toFixed(2) + " " + y0.toFixed(2) + " Q" + (mx + nx * 0.7).toFixed(2) + " " + (my + ny * 0.7).toFixed(2) + " " + xs.toFixed(2) + " " + ys.toFixed(2);
      var a = 0.36 * S, cx = xs + dx * 0.8, cy = ys + dy * 0.8;
      var arc = "M" + (cx + nx * a).toFixed(2) + " " + (cy + ny * a).toFixed(2) + " Q" + (cx - dx * 1.6).toFixed(2) + " " + (cy - dy * 1.6).toFixed(2) + " " + (cx - nx * a).toFixed(2) + " " + (cy - ny * a).toFixed(2);
      html += '<path class="gzMist gzBroke" d="' + d1 + '"/><path class="gzCore gzBroke" d="' + d1 + '"/>' +
        '<circle class="gzRoot" cx="' + x0.toFixed(2) + '" cy="' + y0.toFixed(2) + '" r="1.1" fill="' + (l.col === "w" ? "#fff6d8" : "#b68cff") + '"/>' +
        '<path class="gzWard" d="' + arc + '" style="animation-delay:' + (-k * 0.3).toFixed(2) + 's"/>';
      for (var sp = 0; sp < 3; sp++) {
        var ang = (sp - 1) * 0.9, ex = xs - dx * 2.2 + nx * Math.sin(ang) * 2.2, ey = ys - dy * 2.2 + ny * Math.sin(ang) * 2.2;
        html += '<line class="gzSpark" x1="' + xs.toFixed(2) + '" y1="' + ys.toFixed(2) + '" x2="' + ex.toFixed(2) + '" y2="' + ey.toFixed(2) + '" style="animation-delay:' + (-(sp * 0.27 + k * 0.4)).toFixed(2) + 's"/>';
      }
    });
    gazeLayer.innerHTML = html;
  }
  /* Would this piece be stone if not for a Spell Break link? (an enemy Neverbourne straight beside it) */
  function haunted0(b, r, c) {
    var q = b[r][c]; if (!q) { return false; }
    for (var i = 0; i < 4; i++) {
      var xr = r + [1, -1, 0, 0][i], xc = c + [0, 0, 1, -1][i], w = inside(xr, xc) && b[xr][xc];
      if (w && w.type === "wraith" && w.color !== q.color && !w.pinned) { return true; }
    }
    return false;
  }
  function renderWards() {
    if (!wardLayer) { return; }
    var links = [];
    if (board && !setupMode) {
      for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) {
        var lm = board[r] && board[r][c] && linkedMage(board, r, c);
        if (lm) { links.push({ r0: lm.r, c0: lm.c, r1: r, c1: c, hot: haunted0(board, r, c) }); }
      } }
    }
    var key = links.map(function (l) { return l.r0 + "" + l.c0 + l.r1 + l.c1 + (l.hot ? "h" : ""); }).join("|");
    if (key === wardKey) { return; }
    wardKey = key;
    var S = 100 / 9, html = "";
    links.forEach(function (l, li) {
      var x0 = (l.c0 + 0.5) * S, y0 = (l.r0 + 0.5) * S, x1 = (l.c1 + 0.5) * S, y1 = (l.r1 + 0.5) * S;
      var dx = x1 - x0, dy = y1 - y0, len = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / len, uy = dy / len;
      var bend = Math.min(len * 0.13, 1.6), nx = -uy * bend, ny = ux * bend;
      /* The light starts at the jewel on top of his staff. */
      var gem = { x: (l.c0 + 0.5) * S, y: (l.r0 + (boardEl.classList.contains("flipped") ? 0.49 : 0.51)) * S };
      var sx = gem.x, sy = gem.y, ex = x1 - ux * S * 0.28, ey = y1 - uy * S * 0.28;
      var zd = zigPath(sx, sy, ex, ey, l.r1 * 13 + l.c1 * 7 + 3, 1.3);
      html += '<path class="sbGlow' + (l.hot ? " hot" : "") + '" d="' + zd + '"/><path class="sbCore" d="' + zd + '"/>';
    });
    wardLayer.innerHTML = html;
  }
  var MAGE_COLOR = "#b98bff";
  /* A jagged, lightning-style path between two points (board units 0-100). */
  function zigPath(x1, y1, x2, y2, seed, amp) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L;
    var n = Math.max(3, Math.round(L / 3.2)), d = "M" + x1.toFixed(2) + " " + y1.toFixed(2), r = seed;
    for (var i = 1; i < n; i++) {
      r = (r * 9301 + 49297) % 233280;
      var o = (0.4 + 0.6 * (r / 233280)) * amp * (i % 2 ? 1 : -1);
      d += " L" + (x1 + dx * i / n + nx * o).toFixed(2) + " " + (y1 + dy * i / n + ny * o).toFixed(2);
    }
    return d + " L" + x2.toFixed(2) + " " + y2.toFixed(2);
  }
  /* The Mage's pull: a crackle of force from his staff to the target. */
  function mageZap(z) {
    if (reduceMotion) { return; }
    var S = 100 / 9, x1 = (z.c1 + 0.5) * S, y1 = (z.r1 + 0.51) * S, x2 = (z.c2 + 0.5) * S, y2 = (z.r2 + 0.5) * S;
    var el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    el.setAttribute("viewBox", "0 0 100 100"); el.setAttribute("preserveAspectRatio", "none");
    el.setAttribute("class", "mageZap" + (z.white ? " white" : ""));
    var d1 = zigPath(x1, y1, x2, y2, 7, 1.6), d2 = zigPath(x1, y1, x2, y2, 91, 1.1);
    el.innerHTML = '<path d="' + d1 + '" class="zg"/><path d="' + d1 + '" class="zc"/><path d="' + d2 + '" class="zc thin"/>' +
      '<circle cx="' + x2 + '" cy="' + y2 + '" r="3.2" class="zh"/>';
    boardEl.appendChild(el);
    setTimeout(function () { el.remove(); }, 460);
  }
  function renderArcs() {
    if (!arcLayer) { return; }
    var shots = (selectedMoves.length ? selectedMoves : peekMoves).filter(function (m) { return m.kind === "shoot" || m.kind === "draw" || m.kind === "cleanse"; });
    /* Blocked shots: the Birdsong's lines that end on a Wall or Templar, or
       hit a piece that can't be pushed (something right behind it, or
       another Birdsong). Shown faded with an X: the shot does nothing. */
    var src = selectedMoves.length ? selected : peek;
    var blocked = [];
    var ap = src && board[src.r] && board[src.r][src.c];
    if (ap && ap.type === "archer") {
      for (var di = 0; di < ALL_DIRS.length; di++) {
        var ddr = ALL_DIRS[di][0], ddc = ALL_DIRS[di][1];
        for (var br = src.r + ddr, bc = src.c + ddc; inside(br, bc); br += ddr, bc += ddc) {
          var bp = board[br][bc];
          if (!bp || bp.color === ap.color) { continue; }
          /* First enemy in the line: a Wall or Templar shows the X. */
          if (bp.type === "wall" && bp.color !== ap.color) { blocked.push({ r: br, c: bc }); } /* a Templar is a real target now (shield laughs it off) */
          break;
        }
      }
    }
    var key = shots.map(function (m) { return m.kind + m.fromR + "" + m.fromC + m.targetR + m.targetC; }).join("|") +
      "/" + blocked.map(function (b) { return b.r + "" + b.c; }).join("|");
    if (key === arcKey) { return; }
    arcKey = key;
    var S = 100 / 9, html = "";
    arcLayer.setAttribute("viewBox", "0 0 100 100");
    arcLayer.setAttribute("preserveAspectRatio", "none");
    shots.forEach(function (m) {
      var p0 = { x: (m.fromC + 0.5) * S, y: (m.fromR + 0.5) * S };
      var p2 = { x: (m.targetC + 0.5) * S, y: (m.targetR + 0.5) * S };
      var p1 = arcControl(p0, p2);
      if (m.kind === "cleanse") {
        /* Spell Break preview: a crooked white line with a pulsing blue glow, from his staff's jewel. */
        var cs = { x: (m.fromC + 0.5) * S, y: (m.fromR + (boardEl.classList.contains("flipped") ? 0.49 : 0.51)) * S };
        var ce = { x: (m.targetC + 0.5 - m.dirC * 0.3) * S, y: (m.targetR + 0.5 - m.dirR * 0.3) * S };
        var czd = zigPath(cs.x, cs.y, ce.x, ce.y, m.targetR * 13 + m.targetC * 7 + 3, 1.3);
        html += '<path class="sbGlow" d="' + czd + '"/><path class="sbCore" d="' + czd + '"/>';
        return;
      }
      if (m.kind === "draw") {
        /* The Mage's pull force: a jagged lightning line from him to the
           piece, ending at the edge of its square. */
        var ux2 = -m.dirC, uy2 = -m.dirR;
        var e2 = { x: (m.targetC + 0.5 - ux2 * 0.5) * S, y: (m.targetR + 0.5 - uy2 * 0.5) * S };
        var s2 = { x: (m.fromC + 0.5 + ux2 * 0.3) * S, y: (m.fromR + 0.5 + uy2 * 0.3) * S };
        var zd = zigPath(s2.x, s2.y, e2.x, e2.y, m.targetR * 13 + m.targetC * 7 + 3, 1.3);
        html += '<path d="' + zd + '" fill="none" stroke="' + MAGE_COLOR + '" stroke-opacity="0.35" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<path d="' + zd + '" fill="none" stroke="#efe4ff" stroke-width="0.7" stroke-linejoin="round"/>';
        return;
      }
      if (m.friendly) {
        /* Friendly push: a straight line of soft light-blue dots that stops at
           the near edge of the ally's square, capped with a flat bar there. */
        var ux = m.dirC, uy = m.dirR, L = Math.sqrt(ux * ux + uy * uy);
        var e = { x: (m.targetC + 0.5 - ux * 0.5) * S, y: (m.targetR + 0.5 - uy * 0.5) * S };
        var st = { x: (m.fromC + 0.5 + ux * 0.3) * S, y: (m.fromR + 0.5 + uy * 0.3) * S };
        var nx = -uy / L * S * 0.22, ny = ux / L * S * 0.22;
        html += '<path d="M' + st.x + " " + st.y + " L" + e.x + " " + e.y +
          '" fill="none" stroke="' + PUSH_COLOR + '" stroke-opacity="0.95" stroke-width="1" stroke-dasharray="0.05 1.9" stroke-linecap="round"/>' +
          '<path d="M' + (e.x - nx) + " " + (e.y - ny) + " L" + (e.x + nx) + " " + (e.y + ny) + '" stroke="' + PUSH_COLOR + '" stroke-width="1.3" stroke-linecap="round"/>';
        return;
      }
      var shotCol = m.fire ? "#a45cff" : SHOT_COLOR; /* Spyre fire shots aim in purple */
      html += '<path d="M' + p0.x + " " + p0.y + " Q" + p1.x + " " + p1.y + " " + p2.x + " " + p2.y +
        '" fill="none" stroke="' + shotCol + '" stroke-opacity="' + (m.fire ? 1 : 0.85) + '" stroke-width="' + (m.fire ? 1 : 0.8) + '" stroke-dasharray="1.6 1.4" stroke-linecap="round"/>' +
        '<circle cx="' + p2.x + '" cy="' + p2.y + '" r="1.4" fill="' + shotCol + '"/>';
    });
    /* Blocked lines: the arrow's path is shown, but it stops at the Templar's
       shield: a faint dotted line to the edge of his square, a hard bar
       where it's stopped, and an X. */
    blocked.forEach(function (b) {
      var dR = Math.sign(b.r - src.r), dC = Math.sign(b.c - src.c), L = Math.hypot(dR, dC) || 1;
      var ux = dC / L, uy = dR / L;
      var p0 = { x: (src.c + 0.5 + ux * 0.3) * S, y: (src.r + 0.5 + uy * 0.3) * S };
      var p2 = { x: (b.c + 0.5 - ux * 0.46) * S, y: (b.r + 0.5 - uy * 0.46) * S };
      var bw = S * 0.28, x = 1.5, xc = { x: p2.x - ux * 2.6, y: p2.y - uy * 2.6 };
      html += '<path d="M' + p0.x + " " + p0.y + " L" + p2.x + " " + p2.y +
        '" fill="none" stroke="' + SHOT_COLOR + '" stroke-opacity="0.45" stroke-width="0.7" stroke-dasharray="1 1.6" stroke-linecap="round"/>' +
        '<path d="M' + (p2.x - uy * bw) + " " + (p2.y + ux * bw) + " L" + (p2.x + uy * bw) + " " + (p2.y - ux * bw) +
        '" stroke="#e8e2f2" stroke-opacity="0.95" stroke-width="1.3" stroke-linecap="round"/>' +
        '<path d="M' + (xc.x - x) + " " + (xc.y - x) + " L" + (xc.x + x) + " " + (xc.y + x) + " M" + (xc.x + x) + " " + (xc.y - x) + " L" + (xc.x - x) + " " + (xc.y + x) +
        '" stroke="' + SHOT_COLOR + '" stroke-opacity="0.95" stroke-width="0.9" stroke-linecap="round"/>';
    });
    arcLayer.innerHTML = html;
  }
  var voidEnding = false, overDismissed = false, overSince = null, OVER_WAIT = 2900, gameCountedAny = false, holdOver = false;
  function renderOver() {
    if (holdOver || puzzleMode) { document.getElementById("overShade").hidden = true; return; }
    var el = document.getElementById("overShade");
    var show = gameOver && !setupMode && viewIndex === null && !overDismissed;
    /* Let the final moment play out before the card covers the board. */
    if (!gameOver) { overSince = null; }
    else if (overSince === null) { overSince = Date.now(); setTimeout(renderOver, OVER_WAIT + 30); setTimeout(renderOver, 6230); }
    var ow = voidEnding ? 6200 : OVER_WAIT; /* the void ending plays out fully before the stats card */
    if (show && Date.now() - overSince < ow) { show = false; }
    if (show) {
      document.getElementById("overStats").innerHTML = statsHtml();
      var mine = myColor(), banner = document.getElementById("overBanner");
      var res = lastGain && gameCounted ? lastGain.result : null;
      banner.textContent = res === "win" ? "Victory" : res === "loss" ? "Defeat" : res === "draw" ? "Draw" : "";
      banner.className = res || "";
      document.getElementById("overCard").className = res ? "res-" + res : "";
      document.getElementById("overTitle").textContent = gameCountedAny ? sideWins(endWinner) : statusEl.textContent;
      document.getElementById("overText").textContent =
        hintEl.textContent.replace(/\s*Tap restart to play again\.?/, "");
      if (lastGain && gameCounted && !lastGain.shown) { lastGain.shown = true; xpShow(lastGain); }
      else if (!(lastGain && gameCounted)) { document.getElementById("overXp").innerHTML = ""; }
      document.getElementById("overPts").textContent = ""; /* points are in the stats table */
    }
    if (el.hidden === show) { el.hidden = !show; }
  }
  /* End-card XP: level badge, the breakdown counting up, the bar filling
     from where you were to where you are, and a LEVEL UP burst. */
  function xpShow(g) {
    var box = document.getElementById("overXp");
    var rows = [["Points scored", g.pts]];
    if (g.win) { rows.push(["Victory bonus", g.win]); }
    rows.push(["Battle fought", g.played]);
    function pct(x, lv) { var a = xpFor(lv), b2 = lv < LEVELS.length ? xpFor(lv + 1) : a + 1; return Math.max(0, Math.min(100, 100 * (x - a) / (b2 - a))); }
    box.innerHTML = '<div class="xpHead"><div class="lvBadge"><small>LV</small><b>' + g.lvBefore + '</b></div><div class="lvName"><b>' +
      LEVELS[g.lvBefore - 1] + '</b><span class="lvUp" hidden>LEVEL UP!</span><span class="xpNext"></span></div></div>' +
      '<div class="xpBar2"><i style="width:' + pct(g.before, g.lvBefore) + '%"></i><em></em></div>' +
      '<ul class="xpRows">' + rows.map(function (r) { return '<li><span>' + r[0] + '</span><b data-v="' + r[1] + '">+0</b></li>'; }).join("") +
      '</ul><div class="xpTotal"><span>XP earned</span><b>+0</b></div>';
    var badge = box.querySelector(".lvBadge b"), name = box.querySelector(".lvName b"), next = box.querySelector(".xpNext");
    var bar = box.querySelector(".xpBar2 i"), tot = box.querySelector(".xpTotal b");
    function nextText(x, lv) { next.textContent = lv < LEVELS.length ? (xpFor(lv + 1) - x) + " XP to " + LEVELS[lv] : "Max level"; }
    nextText(g.before, g.lvBefore);
    var els = [].slice.call(box.querySelectorAll(".xpRows b")), i = 0, sum = 0;
    function countRow() {
      if (i >= els.length) { fill(); return; }
      var el = els[i], v = +el.getAttribute("data-v"), t0 = null;
      el.parentNode.classList.add("on");
      (function step(ts) {
        if (t0 === null) { t0 = ts; }
        var k = Math.min(1, (ts - t0) / 420), n = Math.round(v * k);
        el.textContent = "+" + n; tot.textContent = "+" + (sum + n);
        if (k < 1) { requestAnimationFrame(step); } else { sum += v; i++; tick(); setTimeout(countRow, 120); }
      })(performance.now());
      requestAnimationFrame(function (ts) {});
    }
    function tick() { if (!soundOn) { return; } var S = sfxCtx(); if (S) { tone(S, S.ctx.currentTime + 0.01, "triangle", 880, 1320, 0.09, 0.12, 1, 0.2, 0); } }
    function fill() {
      var lv = g.lvBefore;
      function to(lvNow) {
        var target = lvNow < g.lvAfter ? 100 : pct(g.after, g.lvAfter);
        bar.style.transition = "width 0.9s cubic-bezier(.3,.8,.3,1)";
        bar.style.width = target + "%";
        setTimeout(function () {
          if (lvNow < g.lvAfter) {
            lv = lvNow + 1;
            box.classList.remove("leveled"); void box.offsetWidth; box.classList.add("leveled"); box.querySelector(".lvUp").hidden = false; next.hidden = true;
            badge.textContent = lv; name.textContent = LEVELS[lv - 1];
            if (soundOn) { var S = sfxCtx(); if (S) { ascendHit(S, S.ctx.currentTime + 0.02); } }
            bar.style.transition = "none"; bar.style.width = "0%"; void bar.offsetWidth;
            setTimeout(function () { to(lv); }, 350);
          } else { setTimeout(function () { box.querySelector(".lvUp").hidden = true; next.hidden = false; nextText(g.after, g.lvAfter); }, g.lvAfter > g.lvBefore ? 1400 : 0); }
        }, 950);
      }
      to(lv);
    }
    setTimeout(countRow, reduceMotion ? 0 : 500);
  }
  function renderBars() {
    ["w", "b"].forEach(function (col) {
      var other = opponent(col);
      /* Pieces this side has knocked off = what the other side is missing. */
      var have = {};
      for (var r = 0; r < 9; r++) {
        for (var c = 0; c < 9; c++) {
          var p = board[r][c];
          if (p && p.color === other) { have[p.type] = (have[p.type] || 0) + 1; }
        }
      }
      var fallenHtml = "";
      if (!setupMode) {
        FALL_ORDER.forEach(function (t) {
          var gone = Math.max(0, START_COUNT[t] - (have[t] || 0));
          for (var k = 0; k < gone; k++) {
            fallenHtml += '<i><span class="piece ' + other + " " + t + '">' + pieceSvg(t) + "</span></i>";
          }
        });
      }
      var name = vsComputer ? (col === "w" ? PLAYER_NAME : botName) : passNames[col];
      if (online && online.ready && col === online.myColor) { name += " (you)"; }
      if (col === myColor() && keepsRecord()) { name += " \u00b7 Lv " + levelOf(xpTotal()); }
      if (score[col]) { name += " \u00b7 " + score[col] + " pts"; }
      var clk = clockOn() && !setupMode ? fmtClock(clocks[col]) : "";
      var active = !setupMode && !gameOver && turn === col;
      var key = fallenHtml + "|" + name + "|" + clk + "|" + active;
      if (barCache[col] === key) { return; }
      barCache[col] = key;
      fallenEls[col].innerHTML = puzzleMode ? "" : fallenHtml; /* puzzles start with few pieces: nothing was taken */
      if (nameEls[col].textContent !== name) {
        nameEls[col].textContent = name;
        barEls[col].querySelector(".pico").innerHTML = avatarSvg(name, col === "b");
      }
      clockEls[col].textContent = clk;
      clockEls[col].classList.toggle("low", !!clk && clocks[col] < 20000 && !active);
      barEls[col].classList.toggle("active", active);
    });
  }
  var lastMovesEl = document.getElementById("lastMoves");
  var movesPanelEl = document.getElementById("movesPanel");
  var choiceEl = document.createElement("div");
  choiceEl.id = "choice";
  choiceEl.hidden = true;
  var modeEl = document.getElementById("mode");
  var setupEl = document.getElementById("setup");
  var setupPanelEl = document.getElementById("setupPanel");
  var paletteEl = document.getElementById("palette");
  var eraseToolEl = document.getElementById("eraseTool");
  var setupTextEl = document.getElementById("setupText");

  var board, turn, selected, selectedMoves, lastMove, gameOver, seen, vsComputer = true;
  var pendingChoice = null; /* choice buttons on screen, or null */
  var undoStack = []; /* snapshot before each move, for undo */
  var ply = 0; /* half-moves played, for the crumble */
  var moveLog = []; /* one notation string per half-move */
  /* Placeholder notation until the pieces have final names. Squares are
     like chess: files a-i left to right, ranks 1-9 from White's side.
     Letters: E Empress, W Wall, T Templar, S Spear, A Birdsong,
     G Gargoyle, V Vanguard. From-square, a sign for the action, then the
     square acted on:  -  move   >  push   *  shoot   <  pull
     ~  swap   !  sacrifice.  + a piece fell,  # the Empress fell. */
  var LETTER = { queen: "E", wall: "W", mage: "M", highguard: "T", spear: "S",
    archer: "A", gargoyle: "G", wraith: "R", infantry: "V", brute: "B" };
  var SIGN = { move: "-", push: ">", shoot: "*", pull: "<", draw: "<<", stomp: "o", swap: "~", sacrifice: "!", raise: "^" };
  function sqName(r, c) { return "abcdefghi"[c] + (9 - r); }
  function notate(move, type, fallen) {
    var tr = move.targetR !== undefined ? move.targetR : move.toR;
    var tc = move.targetC !== undefined ? move.targetC : move.toC;
    var n = LETTER[type] + sqName(move.fromR, move.fromC) + SIGN[move.kind] +
      sqName(tr, tc);
    if (move.promote) { n += "=" + LETTER[move.promote]; }
    if (move.raise) { n += "=" + LETTER[move.raise]; }
    if (fallen) { n += fallen.type === "queen" ? "#" : "+"; }
    return n;
  }
  /* ---- move history review ----
     Position k = the board after k half-moves. undoStack[k] already holds
     the board before move k+1, so every earlier position is there; the
     live game is position undoStack.length. Reviewing never changes the
     game; any game action returns to it first. */
  var viewIndex = null, live = null;
  function histLen() { return undoStack.length; }
  function showView(k) {
    var n = histLen();
    k = Math.max(0, Math.min(n, k));
    if (k === n) { goLive(); return; }
    if (viewIndex === null) {
      live = { board: board, ring: RING, lastMove: lastMove, ply: ply,
        status: statusEl.textContent, hint: hintEl.textContent };
    }
    viewIndex = k;
    var snap = undoStack[k];
    board = snap.board; RING = snap.ring; lastMove = snap.lastMove; ply = snap.ply;
    selected = null; selectedMoves = []; pendingChoice = null;
    render("Reviewing", k === 0 ? "Start position. » returns to the game." :
      "After move " + Math.ceil(k / 2) + (k % 2 ? " (White)" : " (Black)") +
      ". » returns to the game.");
  }
  function goLive() {
    if (viewIndex === null) { return; }
    viewIndex = null;
    board = live.board; RING = live.ring; lastMove = live.lastMove; ply = live.ply;
    render(live.status, live.hint);
    live = null;
  }
  function renderLog() {
    var n = histLen(), at = viewIndex === null ? n : viewIndex;
    if (at === 0) { lastMovesEl.textContent = n ? "start" : ""; }
    else {
      var i = at - 1, w = i - (i % 2);
      lastMovesEl.textContent = (w / 2 + 1) + ". " + (i % 2 ?
        (viewIndex === null ? moveLog[i - 1] + "  " + moveLog[i] : "… " + moveLog[i]) :
        moveLog[i] + (viewIndex === null && moveLog[i + 1] ? "  " + moveLog[i + 1] : ""));
    }
    /* Move counter leads the line: a move is one turn by each side. */
    lastMovesEl.textContent = "move " + (Math.floor(ply / 2) + 1) +
      (lastMovesEl.textContent ? "  ·  " + lastMovesEl.textContent : "");
    lastMovesEl.classList.toggle("review", viewIndex !== null);
    document.getElementById("navFirst").disabled = at === 0;
    document.getElementById("navPrev").disabled = at === 0;
    document.getElementById("navNext").disabled = viewIndex === null;
    document.getElementById("navLast").disabled = viewIndex === null;
    if (!movesPanelEl.hidden) {
      var html = "";
      for (var j = 0; j < moveLog.length; j += 2) {
        html += (j / 2 + 1) + ". " + mvSpan(j, at) + (moveLog[j + 1] ? " " + mvSpan(j + 1, at) : "") + "<br>";
      }
      movesPanelEl.innerHTML = moveLog.length ? html +
        '<br><span style="color:#777">- move  &gt; push  * shoot  &lt; pull  ~ swap  ! sacrifice  + fell  # Empress fell. Tap a move to see it.</span>' :
        "No moves yet.";
    }
  }
  function mvSpan(j, at) {
    return '<span class="mv' + (j + 1 === at ? " on" : "") + '" data-k="' + (j + 1) + '">' +
      moveLog[j].replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</span>";
  }

  /* ---- chess clock (optional) ----
     Each side gets the same time; only the side to move runs down, from
     White's first move on. Running out loses. Off by default. */
  var CLOCK_STEPS = [0, 3, 5, 10];
  var clockMins = 0, clocks = { w: 0, b: 0 }, clockLast = 0, clockOver = false;
  /* After the collapse each side gets 5 minutes, clock or no clock. */
  /* Built-in clock: 10 minutes each for the first 20 moves, then 5 minutes
     each (+3 s a move) from the collapse. */
  /* Two timed modes: 10 | 5+3 (data-timed 1) and 10 | 10+3 (data-timed 2). */
  var timedMode = true, END_CLOCK_MIN = 5;
  try { var st0 = localStorage.getItem("spyre_timed"); timedMode = st0 !== "0"; END_CLOCK_MIN = st0 === "2" ? 10 : 5; } catch (e) {}
  var START_CLOCK_MIN = 10, END_CLOCK_INC = 3000, endClock = false, clockHoldUntil = 0;
  function startEndClock(holdMs) {
    if (clockMins || !timedMode) { return; }
    endClock = true;
    clocks = { w: END_CLOCK_MIN * 60000, b: END_CLOCK_MIN * 60000 };
    clockHoldUntil = Date.now() + holdMs; clockLast = Date.now(); clockOver = false;
  }
  function clockOn() { return !!(clockMins || endClock); }
  function fmtClock(ms) {
    ms = Math.max(0, ms);
    var sec = Math.ceil(ms / 1000);
    return Math.floor(sec / 60) + ":" + ("0" + (sec % 60)).slice(-2);
  }
  function resetClock() {
    endClock = !clockMins && timedMode;
    clocks = clockMins ? { w: clockMins * 60000, b: clockMins * 60000 } : { w: START_CLOCK_MIN * 60000, b: START_CLOCK_MIN * 60000 };
    clockHoldUntil = 0;
    clockLast = Date.now(); clockOver = false;
  }
  function clockRunning() {
    return clockOn() && !gameOver && !setupMode && !clockOver;
  }
  function tickClock() {
    var now = Date.now();
    if (now < clockHoldUntil) { clockLast = now; return; }
    if (clockRunning() && liveTurnPly() ) {
      clocks[turn] -= now - clockLast;
      if (clocks[turn] <= 0) {
        clocks[turn] = 0; clockOver = true; gameOver = true; moveSeq++;
        goLive();
        render(sideWins(opponent(turn)),
          colorName(turn) + " ran out of time. Tap restart to play again.");
      }
    }
    clockLast = now;
  }
  function liveTurnPly() { return (viewIndex === null ? ply : live.ply) > 0; }
  var moveSeq = 0; /* invalidates a pending computer reply on undo/reset */
  /* Watch mode: the computer plays both sides. */
  var watchMode = false;
  /* Dec 22: never a bot in an online game (a stray "Mode" tap once handed a side to the computer mid-game). */
  function botTurnNow() { if (online) { return false; } return watchMode || (vsComputer && turn === "b"); }
  /* Online: it's the other player's turn, so the board is theirs. */
  var online = null;
  function remoteTurnNow() { return !!(online && online.ready && turn !== online.myColor); }
  function inputLocked() { return botTurnNow() || remoteTurnNow() || !!(online && !online.ready); }
  var setupMode = false;
  var toolColor = "w", toolType = null; /* null type = erase tool */

  function reset() {
    hopeReset(); var oldHope = document.getElementById("hopeless"); if (oldHope) { oldHope.remove(); }
    viewIndex = null; live = null; overDismissed = false;
    /* A new game starts already facing the right way: no spin. */
    boardEl.classList.add("noflipanim");
    setTimeout(function () { boardEl.classList.remove("noflipanim"); }, 60);
    if (typeof BOT_NAMES !== "undefined") {
      botName = BOT_NAMES[Math.floor(Math.random() * BOT_NAMES.length)];
    }
    SHOVE_BAN = null; lastPush = null; forceSpyre = false; holdOver = false;
    partedPieces.forEach(function (el) { el.style.transition = el.style.transform = el.style.filter = el.style.zIndex = ""; }); partedPieces = []; boardEl.classList.remove("hush");
    document.body.classList.remove("spyreDim"); voidEnding = false; RING = 0; ply = 0; moveLog = []; gameCounted = false; score = { w: 0, b: 0 }; gstats = freshStats(); stopEndTheme();
    if (navigator.userActivation ? navigator.userActivation.isActive : true) { setTimeout(introTheme, 0); } gameCountedAny = false; endWinner = null;
    rivalNames = genNames("");
    resetClock();
    board = puzzleMode ? puzzleBoard(puzzleMode.pz) : initialBoard();
    if (puzzleMode) { ply = puzzleMode.pz.ply || 2; RING = puzzleMode.pz.ring || 0; forceSpyre = !!puzzleMode.pz.pyre; puzzleMode.state = "play"; puzzleMode.startPly = ply; }
    turn = "w";
    selected = null;
    selectedMoves = [];
    lastMove = null;
    gameOver = false;
    pendingChoice = null;
    undoStack = [];
    moveSeq++;
    seen = {};
    seen[boardKey(board, turn)] = 1;
    render(colorName("w") + " to move",
      watchMode ? "Watching the computer play itself." :
      remoteTurnNow() ? "Waiting for " + passNames.w + "..." :
      vsComputer ? "Tap a White piece." : colorName("w") + " plays White. Tap a piece.");
    scheduleBot();
  }

  var passNames = { w: "Player 1", b: "Player 2" };
  function colorName(color) {
    if (!vsComputer && !setupMode) { return passNames[color]; }
    return color === "w" ? "White" : "Black";
  }


  /* ---- Your army: you name your Empress; everyone else gets a name of
     their own and keeps a record across games. Cosmetic only. ---- */
  var NAME_POOL = {
    infantry: ["Aldric", "Bram", "Cedric", "Doran", "Edric", "Fenn", "Garrick", "Hale", "Ivo", "Jory", "Leof", "Marek", "Osric", "Perrin", "Roderic", "Soren", "Tobin", "Ulric", "Wystan", "Corwin"],
    archer: ["Maren", "Wren", "Tamsin", "Ysolde", "Linnet", "Elspeth", "Rook", "Ashe", "Faye", "Brisa"],
    highguard: ["Brother Anselm", "Brother Benedict", "Sister Agathe", "Brother Cuthbert", "Sister Hildred", "Brother Odo", "Sister Ermengarde", "Brother Ambrose"],
    gargoyle: ["Vesk", "Grul", "Skarn", "Morth", "Kragg", "Thrass", "Gorrok", "Snarl", "Vul", "Brakka"],
    wraith: ["Vael", "Morrow", "Ashgrave", "Ysmay", "Corvane", "Lirien", "Sorrow", "Nyx"],
    brute: ["Gorm", "Ox", "Big Tam", "Hrolf", "Dunk", "Bogg", "Grundle", "Mauler"],
    wall: ["Grimhold", "Ironside", "Old Stone", "Bulwark", "Thornwall", "Hearthguard"],
    mage: ["Orrin", "Sefa", "Calder", "Ilse", "Merrit", "Thessaly", "Ambrose", "Wynn"],
    queen: ["Aveline", "Seraphine", "Rowena", "Morwen", "Isabeau", "Gwenllian", "Aelith", "Sabine"]
  };
  var ARMY_KEY = "spyre_army_v1";
  function armySlots() {
    var out = [];
    [[BACK_ROW, "b"], [GUARD_ROW, "f"]].forEach(function (row) {
      for (var c = 0; c < 9; c++) { if (row[0][c]) { out.push({ id: row[1] + c, type: row[0][c] }); } }
    });
    return out;
  }
  function genNames(empress) {
    var used = {}, names = {};
    armySlots().forEach(function (sl) {
      var pool = NAME_POOL[sl.type] || NAME_POOL.infantry, n, tries = 0;
      do { n = pool[Math.floor(Math.random() * pool.length)]; } while (used[n] && ++tries < 40);
      used[n] = true; names[sl.id] = sl.type === "queen" ? (empress || n) : n;
    });
    return names;
  }
  var army = null;
  try { army = JSON.parse(localStorage.getItem(ARMY_KEY) || "null"); } catch (e) { army = null; }
  if (!army || !army.names) { army = { empress: "", names: genNames(""), stats: {}, games: 0, wins: 0 }; }
  armySlots().forEach(function (sl) { if (!army.names[sl.id]) { army.names[sl.id] = genNames("")[sl.id]; } });
  function saveArmy() { try { localStorage.setItem(ARMY_KEY, JSON.stringify(army)); } catch (e) {} }
  function myArmyNames() {
    var n = Object.assign({}, army.names);
    var q = armySlots().filter(function (sl) { return sl.type === "queen"; })[0];
    if (q && army.empress) { n[q.id] = army.empress; }
    return n;
  }
  var rivalNames = genNames("");
  /* Which side is yours (for names and records). */
  function myColor() {
    if (setupMode) { return null; }
    if (online && online.ready) { return online.myColor; }
    if (vsComputer) { return watchMode ? null : "w"; }
    return "w";
  }
  function keepsRecord() { return !puzzleMode && !setupMode && !(vsComputer && watchMode) && (vsComputer || (online && online.ready)); }
  function sideNames(color) {
    if (online && online.ready) { return color === online.myColor ? myArmyNames() : (online.oppArmy || rivalNames); }
    return color === myColor() ? myArmyNames() : rivalNames;
  }
  function pName(p) {
    if (!p) { return ""; }
    if (p.type !== "queen") { return colorName(p.color) + " " + NAME[p.type]; }
    var n = p.id ? sideNames(p.color)[p.id] : "";
    return n ? "Empress " + n : colorName(p.color) + " Empress";
  }
  /* Where a piece started, for telling your two Vanguards apart. */
  function homeSq(id, color) {
    var c = +id.slice(1), r = id[0] === "f" ? 6 : 7;
    if (color === "b") { r = 8 - r; }
    return "abcdefghi"[c] + (9 - r);
  }
  function pStats(p) {
    if (!p || !p.id || p.color !== myColor()) { return null; }
    return army.stats[p.id] || (army.stats[p.id] = { k: 0, f: 0, s: 0 });
  }
  function statLine(st) {
    if (!st) { return ""; }
    var bits = [st.k + (st.k === 1 ? " takedown" : " takedowns")];
    if (st.s) { bits.push(st.s + (st.s === 1 ? " sacrifice" : " sacrifices")); }
    bits.push(st.f ? "fallen " + st.f + "×" : "never fallen");
    return bits.join(" · ");
  }

  /* ---- Points: throw a piece off and score. Just for show for now. ---- */
  var PTS = { infantry: 30, archer: 40, brute: 40, wall: 40, mage: 50, gargoyle: 50, highguard: 50, wraith: 60, spear: 30, queen: 500 };
  var PTS_SAC = 100, PTS_PIN = 10, PTS_PIN_EMPRESS = 100, PTS_STONE = 25;
  var score = { w: 0, b: 0 };
  /* Points float up beside the scorer's name, off the board. */
  function addPts(color, pts, label, delay) {
    if (!pts) { return; }
    score[color] += pts;
    setTimeout(function () {
      var bar = barEls[color]; if (!bar) { return; }
      var g = document.createElement("span");
      g.className = "barPts" + (pts >= 500 ? " big" : "");
      g.textContent = "+" + pts;
      if (label) { var sm = document.createElement("small"); sm.textContent = label; g.appendChild(sm); }
      bar.appendChild(g);
      barCache[color] = null; renderBars();
      setTimeout(function () { g.remove(); }, 1700);
    }, reduceMotion ? 0 : delay || 0);
  }
  /* Per-game stats for the end screen. */
  function freshStats() { var z = function () { return { kills: 0, by: {}, pyre: 0, stone: 0, pin: 0, sac: 0, lost: 0 }; }; return { w: z(), b: z(), tide: { down: { w: 0, b: 0 }, bal: { w: 0, b: 0 }, turn: { w: 0, b: 0 } } }; }
  var gstats = freshStats();
  function tally(move, mover, fallen, burned, stonesBefore, crumbled) {
    if (!mover) { return; }
    var c = mover.color, o = opponent(c), G = gstats;
    if (fallen) {
      G[fallen.color].lost++;
      if (fallen.color !== c) {
        G[c].kills++; G[c].by[mover.type] = (G[c].by[mover.type] || 0) + 1;
        if (burned) { G[c].pyre++; }
        if (move.kind === "sacrifice") { G[c].sac++; G[c].lost++; }
      }
    }
    (crumbled || []).forEach(function (f) { G[f.color].lost++; });
    var after = stoneSet(board);
    Object.keys(after).forEach(function (k) { if (!stonesBefore[k] && after[k].color === o) { G[c].stone++; } });
    if (move.kind === "shoot" && !move.friendly) {
      for (var r = 0; r < 9; r++) { for (var cc = 0; cc < 9; cc++) {
        var p = board[r][cc]; if (p && p.pinned && p.color === o) { G[c].pin++; r = 9; break; }
      } }
    }
  }
  function statsHtml() {
    var G = gstats, rows = [
      ["Thrown off", "kills"], ["Into the Spyre", "pyre"], ["Petrified", "stone"], ["Pinned", "pin"],
      ["Sacrifices", "sac"], ["Pieces lost", "lost"]];
    function top(col) {
      var best = null, n = 0;
      Object.keys(G[col].by).forEach(function (t) { if (G[col].by[t] > n) { n = G[col].by[t]; best = t; } });
      return best ? NAME[best] + " (" + n + ")" : "\u2014";
    }
    var h = '<table class="endStats"><tr><th></th><th>Dawn' + (colorName("w") !== "White" ? "<small>" + escHtml(colorName("w")) + "</small>" : "") +
      "</th><th>Dusk" + (colorName("b") !== "Black" ? "<small>" + escHtml(colorName("b")) + "</small>" : "") + "</th></tr>";
    rows.forEach(function (rw) { h += "<tr><td>" + rw[0] + "</td><td>" + G.w[rw[1]] + "</td><td>" + G.b[rw[1]] + "</td></tr>"; });
    h += "<tr><td>Points</td><td>" + score.w + "</td><td>" + score.b + "</td></tr>";
    h += "<tr><td>Top fighter</td><td>" + top("w") + "</td><td>" + top("b") + "</td></tr></table>";
    return h;
  }
  function scoreMove(move, mover, fallen, burned, stonesBefore, delay) {
    if (!mover) { return; }
    var c = mover.color;
    if (fallen && fallen.color !== c) {
      var base = (PTS[fallen.type] || 30) * (burned ? 3 : 1);
      var lab = fallen.type === "queen" ? (burned ? "EMPRESS \u00b7 SPYRE \u00d73" : "EMPRESS") : move.kind === "sacrifice" ? "SACRIFICE" : burned ? "SPYRE \u00d73" : "";
      addPts(c, base + (move.kind === "sacrifice" ? PTS_SAC : 0), lab, delay);
      return;
    }
    var after = stoneSet(board), fresh = 0;
    Object.keys(after).forEach(function (k) { if (!stonesBefore[k] && after[k].color !== c) { fresh++; } });
    /* A shot can both pin and (by knocking it next to the Neverbourne) petrify:
       score both. */
    if (move.kind === "shoot" && !move.friendly && move.dist !== undefined) {
      pinScan: for (var r = 0; r < 9; r++) { for (var cc = 0; cc < 9; cc++) {
        var p = board[r][cc]; if (p && p.pinned && p.color !== c && p.type === "queen") { addPts(c, PTS_PIN_EMPRESS, "EMPRESS PINNED", delay); break pinScan; }
        if (p && p.pinned && p.color !== c) { addPts(c, PTS_PIN, "PINNED", delay); break pinScan; }
      } }
    }
    if (fresh) { addPts(c, PTS_STONE * fresh, fresh > 1 ? "PETRIFIED \u00d7" + fresh : "PETRIFIED", (delay || 0) + (move.kind === "shoot" ? 350 : 0)); }
  }
  function ptsPop(r, c, text, burn) {
    var S = boardEl.clientWidth / 9;
    var g = document.createElement("div");
    g.className = "fxPts";
    g.style.left = (c * S - S * 0.5) + "px"; g.style.top = (r * S) + "px";
    g.style.width = (S * 2) + "px"; g.style.height = S + "px";
    g.innerHTML = '<span class="' + (burn ? "burn" : "") + '"></span>';
    g.firstChild.textContent = text;
    boardEl.appendChild(g);
    setTimeout(function () { g.remove(); }, 1400);
  }
  /* ---- Callouts ---- */
  var CO_COLOR = { raise: "#5ee68f", spyre: "#c58aff", pin: "#ff3d1f", stone: "#7fe3c6", fall: "#b48cff", burn: "#d29aff", sac: "#d84cff",
    queen: "#ff2424", crumble: "#d8b46a", level: "#ffd24a", recall: "#fff2b8", balance: "#e8f3ff", tide: "#38d0e8", void: "#c9c3d6", fed: "#c58aff" };
  var CO_GRAD = {
    pin:     ["#ffc2a8", "#ff3b24", "#8c0a0a"],
    stone:   ["#eafff8", "#5ee3c2", "#16756a"],
    fall:    ["#f2e2ff", "#a46bff", "#3e1690"],
    burn:    ["#ffffff", "#d29aff", "#5a1aa0"],
    sac:     ["#ffdcff", "#d44cff", "#5e138f"],
    queen:   ["#ffe7a0", "#ff3a26", "#6e0707"],
    crumble: ["#fff3c8", "#e3b552", "#7c4f17"],
    level:   ["#fffbe0", "#ffd24a", "#a8650c"],
    spyre:   ["#ffffff", "#c58aff", "#4a148f"],
    recall:  ["#ffffff", "#fff2b8", "#d9a521"],
    raise:   ["#f0fff3", "#5ee68f", "#14612f"],
    balance: ["#ffffff", "#dfe9f5", "#6f86a3"],
    tide:    ["#e8fdff", "#2ec8e6", "#0b4f86"],
    void:    ["#f4f1f8", "#a79fb8", "#3b3548"],
    fed:     ["#ffffff", "#c58aff", "#4a148f"]
  };
  var coTimer = null;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function whose(p) {
    var mine = myColor();
    if (mine) { return (p.color === mine ? "Your " : "Their ") + NAME[p.type]; }
    return colorName(p.color) + "'s " + NAME[p.type];
  }
  /* Callouts wait for the animation: the arrow lands, the piece drops. */
  var coDelayNext = 0, coShowTimer = null;
  function fxDelay(fx) {
    if (!fx || reduceMotion) { return 0; }
    var d = 0;
    if (fx.arrow) { d = Math.max(d, arrowTime(fx.arrow) + 60); }
    if (fx.zap) { d = Math.max(d, 420); }
    if (fx.recall) { d = Math.max(d, 1450); } /* "Recalled!" when she lands */
    if (fx.raise) { d = Math.max(d, 1750); } /* "Rise!" when he is up */
    fx.slides.forEach(function (sl) { d = Math.max(d, sl.delay + (sl.dur || 190) + 10); });
    fx.falls.forEach(function (f) { d = Math.max(d, f.delay + (f.burn ? 550 : 450)); });
    return d;
  }
  var coBusyUntil = 0;
  /* small: something you did to them. Smaller word, lighter sound, no jolt. */
  function callout(kind, title, sub, small) {
    if (VERB_AT[kind]) { try { musicVerb(VERB_AT[kind]); } catch (e) {} }
    /* Never cut one off early: a second callout waits its turn. */
    var now = Date.now(), wait = Math.max(coDelayNext, coBusyUntil - now);
    coBusyUntil = now + wait + 900; /* fast, but never cut off */
    if (wait > 0) { setTimeout(function () { showCallout(kind, title, sub, small); }, wait); }
    else { showCallout(kind, title, sub, small); }
  }
  function showCallout(kind, title, sub, small) {
    var el = document.getElementById("callout");
    if (!el || viewIndex !== null) { return; }
    if (!CO_GRAD[kind]) { kind = "recall"; } /* unknown styles borrow a known one */
    var g = CO_GRAD[kind];
    el.innerHTML = '<div class="co-in" style="--c:' + CO_COLOR[kind] + ";--glow:" + g[1] + "80;--g:linear-gradient(180deg," +
      g[0] + " 8%," + g[1] + " 52%," + g[2] + ' 96%)"><div class="co-t"></div><div class="co-s"></div></div>';
    el.querySelector(".co-t").textContent = title;
    if (title.length > 12) { el.querySelector(".co-t").classList.add("long"); }
    el.querySelector(".co-s").textContent = kind === "void" || kind === "fed" ? (sub || "") : ""; /* the title says it all, except the void ending */
    /* Centered on the board, not the top of the screen. */
    var br = boardEl.getBoundingClientRect();
    el.style.top = Math.round(br.top + br.height / 2 - 59) + "px";
    el.style.left = Math.round(br.left + br.width / 2) + "px";
    el.style.width = Math.round(Math.min(br.width + 40, window.innerWidth)) + "px";
    el.hidden = false;
    var voKey = title === "Cornered!" ? "corner" : kind;
    voice(voKey);
    if (kind === "fall" || kind === "burn" || kind === "fed" || kind === "queen" && /fallen|Spyre feeds|chosen/.test(title)) { setTimeout(function () { spyreStrike(true); }, 60); }
    if ((kind === "stone" || kind === "pin") && !reduceMotion) {
      var pf = document.createElement("div");
      pf.className = "petFlash" + (kind === "pin" ? " pinFlash" : "");
      pf.style.setProperty("--fy", Math.round(br.top + br.height / 2) + "px");
      document.body.appendChild(pf);
      setTimeout(function () { pf.remove(); }, 650);
    }
    if (kind === "spyre") { el.querySelector(".co-in").classList.add("spyre"); }
    if (kind === "void" || kind === "fed") { el.querySelector(".co-in").classList.add("void"); }
    if (kind === "recall" || kind === "foresight") { var ci = el.querySelector(".co-in"); ci.classList.add("recall"); goldDust(ci, 34, 0.5, 0.5, 0.42, 0.18); }
    /* Same size and same weight whoever it happens to. Only the sound for
       cornering THEIR Empress differs: a strike, not your own dread. */
    /* Moments with a voice line play just the voice. */
    if (!VO_SRC[voKey] && kind !== "raise") stinger(title === "Cast the Empress into the Spyre!" ? "smash" : kind === "spyre" || kind === "fed" ? "spyre" : kind === "recall" ? "recall" : kind === "foresight" ? "foresight" : kind === "balance" ? "angel" : kind === "tide" ? "level" : kind === "level" ? "level" : title === "Cornered!" ? (small ? "hit" : "cornered") : "hit");
    if (false) { /* big moments no longer shake the board */
      boardEl.classList.remove("quake"); void boardEl.offsetWidth; boardEl.classList.add("quake");
      setTimeout(function () { boardEl.classList.remove("quake"); }, 340);
    }
    clearTimeout(coTimer); coTimer = setTimeout(function () { el.hidden = true; el.innerHTML = ""; }, kind === "void" || kind === "fed" ? 4800 : kind === "spyre" ? 3600 : kind === "recall" ? 1650 : 1500);
  }
  /* Stilltongue (Dec 23): a small terrified face pops up over each piece
     the Neverbourne just turned to stone, then fades away. */
  function fearFaces(pieces) {
    pieces.forEach(function (p, i) {
      for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) { if (board[r][c] === p) {
        var f = document.createElement("div"); f.className = "fxFear";
        f.style.left = (c * 100 / 9) + "%"; f.style.top = (r * 100 / 9) + "%";
        f.innerHTML = '<i style="animation-delay:' + (i * 90) + 'ms"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="#f4efe2" stroke="#2a2420" stroke-width="1.6"/><path d="M6.6 7.4l3 1.1M17.4 7.4l-3 1.1" stroke="#2a2420" stroke-width="1.4" stroke-linecap="round"/><circle cx="8.6" cy="10.6" r="1.5" fill="#2a2420"/><circle cx="15.4" cy="10.6" r="1.5" fill="#2a2420"/><ellipse cx="12" cy="16.4" rx="2.3" ry="3" fill="#2a2420"/></svg></i>';
        boardEl.appendChild(f); setTimeout(function () { f.remove(); }, 1700 + i * 90);
      } } }
    });
  }
  function stoneSet(b) {
    var out = {};
    for (var r = 0; r < 9; r++) {
      for (var c = 0; c < 9; c++) {
        var p = b[r][c];
        if (p && p.type !== "queen" && haunted(b, r, c, p.color)) { out[p.color + (p.id || r + "," + c) + p.type] = p; }
      }
    }
    return out;
  }
  function queenCallout(q, how) {
    var nm = pName(q);
    var mc0 = online && online.ready ? online.myColor : (vsComputer && !watchMode ? "w" : null);
    var head0 = mc0 ? (q.color === mc0 ? "DEFEAT." : "VICTORY.") : colorName(opponent(q.color)).toUpperCase() + " WINS.";
    if (how === "burn") {
      /* The Spyre victory: she is devoured, and the Spyre sleeps. */
      voidEnding = true;
      callout("fed", head0, "Devoured by the Spyre. It sleeps... for now.");
      setTimeout(function () { document.body.classList.add("spyreDim"); }, 2600);
    }
    else if (how === "leap") { callout("queen", "The Empress has chosen...", nm); }
    else {
      /* Lost to the void (off the edge or in a collapse): a win, but the
         Spyre's call goes unanswered. It flares once, hungry, then goes dark. */
      voidEnding = true;
      callout("void", head0, "Lost to the void. The Spyre will wake again.");
      if (spyreOpen()) { spyreStrike(true); setTimeout(function () { document.body.classList.add("spyreDim"); }, 500); }
    }
  }
  /* Big moments are for what happens to YOU. In pass-and-play and when
     watching, both sides count. */
  function hitsMe(p) {
    var mc = online && online.ready ? online.myColor : (vsComputer && !watchMode ? "w" : null);
    return !mc || (p && p.color === mc);
  }
  /* Gold light-dust: sparks that drift up and fade. (fx, fy) is the
     spawn center as a fraction of the box, spread its size. */
  function goldDust(box, n, fx, fy, spreadX, spreadY) {
    if (reduceMotion) { return; }
    for (var i = 0; i < n; i++) {
      var d = document.createElement("i");
      d.className = "goldDust" + (Math.random() < 0.45 ? " s" : "");
      d.style.left = ((fx + (Math.random() - 0.5) * spreadX * 2) * 100) + "%";
      d.style.top = ((fy + (Math.random() - 0.5) * spreadY * 2) * 100) + "%";
      d.style.setProperty("--x", ((Math.random() - 0.5) * 40).toFixed(0) + "px");
      d.style.setProperty("--y", (-30 - Math.random() * 70).toFixed(0) + "px");
      d.style.setProperty("--d", (1.2 + Math.random() * 1.2).toFixed(2) + "s");
      d.style.setProperty("--w", (Math.random() * 0.8).toFixed(2) + "s");
      box.appendChild(d);
    }
  }
  /* A column of holy light on a square, as if the piece was beamed there. */
  /* Recall: a column of light comes down on both squares and pulls the
     Templar and the Empress up. They come back down on each other's squares. */
  var RECALL_MS = 2100, rcLand = null; /* redraws keep her landing animation running */
  function recallFx(R, S) {
    var land = squareEls[R.t.r][R.t.c].piece;
    if (soundOn) { var SA = sfxCtx(); if (SA) { recallBeamUp(SA, SA.ctx.currentTime + 0.02); } }
    if (reduceMotion) { if (land) { land.classList.add("beamIn"); setTimeout(function () { land.classList.remove("beamIn"); }, 620); } return; }
    [R.t, R.q].forEach(function (x) {
      if (!x) { return; }
      var isLand = x === R.t || (x === R.q && !R.raise);
      var col = document.createElement("div");
      col.className = "rcCol" + (isLand ? " land" : "") + (R.raise ? " raise" : "");
      col.style.left = (x.c * S) + "px"; col.style.top = (x.r * S) + "px"; col.style.width = col.style.height = S + "px";
      col.innerHTML = "<i></i><u></u><b></b>";
      boardEl.appendChild(col);
      setTimeout(function () { col.remove(); }, RECALL_MS + 200);
      if (x.p) {
        var g = document.createElement("div");
        g.className = "fxGhost rcUp";
        g.style.left = (x.c * S) + "px"; g.style.top = (x.r * S) + "px"; g.style.width = g.style.height = S + "px";
        g.innerHTML = '<span class="piece ' + x.p.color + " " + x.p.type + '">' + pieceSvg(x.p.type) + "</span>";
        boardEl.appendChild(g);
        setTimeout(function () { goldDust(g, 10, 0.5, 0.45, 0.3, 0.3); }, 380);
        setTimeout(function () { g.remove(); }, 1500);
      }
    });
    var land2 = R.q && !R.raise ? squareEls[R.q.r][R.q.c].piece : null;
    if (land2 && land2.firstChild) { land2.classList.remove("rcDown"); void land2.offsetWidth; land2.classList.add("rcDown"); setTimeout(function () { land2.classList.remove("rcDown"); }, RECALL_MS); }
    if (land && land.firstChild) {
      rcLand = { r: R.t.r, c: R.t.c, until: Date.now() + RECALL_MS };
      land.classList.remove("rcDown"); void land.offsetWidth; land.classList.add("rcDown");
      setTimeout(function () { land.classList.remove("rcDown"); }, RECALL_MS);
    }
  }
  /* Raise the dead: a violet rune circle burns into the square, the Mage
     crumbles into drifting violet dust, and the fallen piece claws up out of
     the ground in dark purple light, then takes its own colors. */
  var RAISE_MS = 2300;
  function raiseFx(R, S) {
    var land = squareEls[R.r][R.c].piece;
    /* Dec 23: Bobby's Rise clip (with reverb) replaces the synth; its peak lands as the piece breaks the ground */
    if (soundOn) { var SA = sfxCtx(); if (SA) { riseSound(SA, SA.ctx.currentTime + 0.75); } }
    if (reduceMotion) { return; }
    var box = document.createElement("div");
    box.className = "rdBox";
    box.style.left = (R.c * S) + "px"; box.style.top = (R.r * S) + "px"; box.style.width = box.style.height = S + "px";
    box.innerHTML = "<i class='rdGlow'></i><i class='rdRune'></i><i class='rdRune b'></i><i class='rdPillar'></i>";
    /* a little skull that rises off the Mage and fades (on top of the dissolving Mage) */
    var sbox = document.createElement("div"); sbox.className = "rdBox rdSkullBox";
    sbox.style.left = (R.c * S) + "px"; sbox.style.top = (R.r * S) + "px"; sbox.style.width = sbox.style.height = S + "px";
    sbox.innerHTML = "<i class='rdSkull'><svg viewBox='0 0 24 24'><path d='M12 2.5c-4.7 0-8 3.2-8 7.6 0 2.6 1.2 4.6 3 5.8v2.6c0 .8.6 1.4 1.4 1.4h1.2v-2h1.6v2h1.6v-2h1.6v2h1.2c.8 0 1.4-.6 1.4-1.4v-2.6c1.8-1.2 3-3.2 3-5.8 0-4.4-3.3-7.6-8-7.6z' fill='#e9fff0'/><circle cx='8.9' cy='10.6' r='2.1' fill='#0d3b1f'/><circle cx='15.1' cy='10.6' r='2.1' fill='#0d3b1f'/><path d='M12 13.4l-1.2 2.1h2.4z' fill='#0d3b1f'/></svg></i>";
    boardEl.appendChild(sbox); setTimeout(function () { sbox.remove(); }, 2000);
    boardEl.appendChild(box);
    setTimeout(function () { box.remove(); }, RAISE_MS + 200);
    /* the Mage: violet, then he comes apart from the top down into motes */
    if (R.p) {
      var g = document.createElement("div");
      g.className = "fxGhost rdDis";
      g.style.left = (R.c * S) + "px"; g.style.top = (R.r * S) + "px"; g.style.width = g.style.height = S + "px";
      g.innerHTML = '<span class="piece ' + R.p.color + " " + R.p.type + '">' + pieceSvg(R.p.type) + "</span>";
      boardEl.appendChild(g);
      setTimeout(function () { g.remove(); }, 1300);
      for (var i = 0; i < 34; i++) {
        var m = document.createElement("i");
        m.className = "rdMote" + (i % 3 === 0 ? " dk" : "");
        var fy = 0.18 + (i / 34) * 0.66; /* top of him goes first */
        m.style.left = (25 + Math.random() * 50) + "%"; m.style.top = (fy * 100) + "%";
        m.style.setProperty("--x", ((Math.random() - 0.5) * S * 0.9).toFixed(0) + "px");
        m.style.setProperty("--y", ((boardEl.classList.contains("flipped") ? 1 : -1) * (0.4 + Math.random() * 0.9) * S).toFixed(0) + "px");
        m.style.setProperty("--w", (0.25 + (i / 34) * 0.6 + Math.random() * 0.08).toFixed(2) + "s");
        m.style.setProperty("--d", (0.7 + Math.random() * 0.6).toFixed(2) + "s");
        box.appendChild(m);
      }
    }
    /* tiny white magic sparkles that twinkle and drift up around the rising piece */
    for (var sp = 0; sp < 22; sp++) {
      var sk = document.createElement("i"); sk.className = "rdSpark";
      sk.style.left = (8 + Math.random() * 84) + "%"; sk.style.top = (20 + Math.random() * 75) + "%";
      sk.style.setProperty("--y", ((boardEl.classList.contains("flipped") ? 1 : -1) * (0.15 + Math.random() * 0.45) * S).toFixed(0) + "px");
      sk.style.setProperty("--w", (0.85 + Math.random() * 1.1).toFixed(2) + "s");
      sk.style.setProperty("--z", (0.6 + Math.random() * 0.8).toFixed(2));
      box.appendChild(sk);
    }
    /* rubble kicked up as the piece breaks through */
    for (var k = 0; k < 12; k++) {
      var rb = document.createElement("i");
      rb.className = "rdRubble";
      rb.style.left = (18 + Math.random() * 64) + "%";
      rb.style.setProperty("--x", ((Math.random() - 0.5) * S * 0.7).toFixed(0) + "px");
      rb.style.setProperty("--y", ((boardEl.classList.contains("flipped") ? 1 : -1) * (0.15 + Math.random() * 0.35) * S).toFixed(0) + "px");
      rb.style.setProperty("--w", (1.05 + Math.random() * 0.25).toFixed(2) + "s");
      box.appendChild(rb);
    }
    if (land && land.firstChild) {
      rcLand = { r: R.r, c: R.c, until: Date.now() + RAISE_MS, cls: "rdRise" };
      land.classList.remove("rdRise"); void land.offsetWidth; land.classList.add("rdRise");
      setTimeout(function () { land.classList.remove("rdRise"); }, RAISE_MS);
    }
  }
  function lightColumn(r, c) {
    if (reduceMotion) { return; }
    var g = document.createElement("div");
    g.className = "fxBeam";
    g.style.left = (c * 100 / 9) + "%"; g.style.top = (r * 100 / 9) + "%";
    g.innerHTML = "<i></i><b></b>";
    boardEl.appendChild(g);
    goldDust(g, 14, 0.5, 0.65, 0.4, 0.2);
    setTimeout(function () { g.remove(); }, 2600);
  }
  /* Comebacks: once a side has been 2 pieces down, getting back to even
     shows "Balance restored!", and pulling ahead shows "The tide has
     turned!". Each can happen once per side per game, so they stay rare. */
  function tideCheck() {
    var n = { w: 0, b: 0 };
    for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) { var p = board[r][c]; if (p && p.type !== "queen") { n[p.color]++; } } }
    var T = gstats.tide || (gstats.tide = { down: { w: 0, b: 0 }, bal: { w: 0, b: 0 }, turn: { w: 0, b: 0 } });
    ["w", "b"].forEach(function (x) {
      var o = x === "w" ? "b" : "w", lead = n[x] - n[o];
      if (lead <= -2) { T.down[x] = 1; return; }
      if (!T.down[x]) { return; }
      if (lead >= 1 && !T.turn[x]) { T.turn[x] = 1; T.bal[x] = 1; callout("tide", "The tide has turned!", ""); }
      else if (lead === 0 && !T.bal[x]) { T.bal[x] = 1; callout("balance", "Balance restored!", ""); }
    });
  }
  function moveCallout(move, mover, fallen, burned, stonesBefore, crumbled) {
    if (fallen && fallen.type === "queen") { queenCallout(fallen, burned ? "burn" : "fall"); return; }
    var cq = (crumbled || []).filter(function (f) { return f.type === "queen"; })[0];
    if (cq) { queenCallout(cq, "crumble"); return; }
    if (crumbled) { callout("crumble", "Collapse!", crumbled.length ? crumbled.length + (crumbled.length === 1 ? " piece falls" : " pieces fall") + " into the void." : "The edge falls into the void."); return; }
    var sm = fallen && !hitsMe(fallen);
    if (move.kind === "stomp") { callout("stomp", "Fat Foot!", "The floor caves in.", !hitsMe(mover)); return; }
    if (move.kind === "raise") { callout("raise", "Rise!", "", !hitsMe(mover)); return; }
    if (move.recall && !fallen) { callout("recall", "Recalled!", "", !hitsMe(mover)); return; }
    if (move.kind === "sacrifice" && fallen) {
      callout("sac", "Sacrifice!", "The Gargoyle takes " + whose(fallen).replace(/^Your/, "your").replace(/^Their/, "their") + " down with him.", sm); return;
    }
    if (fallen && burned) { callout("burn", "Into the Spyre!", whose(fallen) + " fades into the Spyre.", sm); return; }
    if (fallen) { callout("fall", "Banished!", whose(fallen) + " falls from the tower.", sm); return; }
    /* A shot announces the pin, even if the target was also knocked next
       to the Neverbourne and turned to stone. */
    if (move.kind === "shoot" && move.blocked) { return; } /* the shield's laugh says it all */
    if (move.kind === "shoot" && !move.friendly) {
      for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) {
        var p = board[r][c];
        /* If the shot leaves her Empress cornered, "Cornered!" says it all:
           skip "Pinned!" for her. */
        if (p && p.pinned && p.type === "queen" && p.color !== mover.color && isCornered(board, p.color)) { return; }
        if (p && p.pinned && p.color !== mover.color) {
          callout("pin", "Pinned!", p.type === "queen" ? whose(p) + " is pinned. No one can rescue her next turn." : p.type === "wraith" ? whose(p) + " is pinned. Its spell is broken until your next move." : whose(p) + " is pinned in place.", !hitsMe(p));
          return;
        }
      } }
    }
    var after = stoneSet(board), fresh = [], theirs = [];
    Object.keys(after).forEach(function (k) { if (!stonesBefore[k]) { (hitsMe(after[k]) ? fresh : theirs).push(after[k]); } });
    if (fresh.length || theirs.length) {
      var list = fresh.length ? fresh : theirs;
      callout("stone", "Petrified!",
        list.length > 1 ? "Fear turns " + list.length + " pieces to stone." : whose(list[0]) + " is struck with fear and turns to stone.", !fresh.length);
      return;
    }
  }
  /* At the start of your turn: which of your pieces can't move. */
  function stuckNote(color) {
    if (botTurnNow() || remoteTurnNow()) { return ""; }
    var pin = [], stone = [];
    for (var r = 0; r < 9; r++) {
      for (var c = 0; c < 9; c++) {
        var p = board[r][c];
        if (!p || p.color !== color || p.type === "queen") { continue; }
        if (p.pinned) { pin.push(NAME[p.type]); }
        else if (haunted(board, r, c, color)) { stone.push(NAME[p.type]); }
      }
    }
    var out = "";
    if (stone.length) { out += "Petrified: your " + stone.join(", ") + ". "; }
    if (pin.length) { out += "Pinned: your " + pin.join(", ") + ". "; }
    return out;
  }
  function pieceLabel(p) {
    var st = pStats(p);
    if (p.type === "queen") { return pName(p); }
    return NAME[p.type] + (st ? " " + homeSq(p.id, p.color) + " · " + statLine(st) : "");
  }
  function recordFalls(mover, move, fallen, burned, crumbled) {
    var mine = myColor(); if (!keepsRecord() || !mine) { return; }
    if (mover && mover.color === mine && move.kind === "sacrifice") { var ms = pStats(mover); ms.s++; ms.f++; }
    if (fallen && mover && mover.color === mine && fallen.color !== mine) { pStats(mover).k++; }
    if (fallen && fallen.color === mine) { pStats(fallen).f++; }
    (crumbled || []).forEach(function (f) { if (f.color === mine) { pStats(f).f++; } });
    saveArmy();
  }
  function fallText(mover, move, fallen, burned) {
    if (!fallen) { return ""; }
    if (move.kind === "sacrifice") { return " " + pName(mover) + " sacrificed himself and took " + pName(fallen) + " down with him."; }
    var verb = move.kind === "shoot" && move.friendly ? " nudged " : move.kind === "shoot" ? " shot " : move.kind === "pull" ? " dragged " : move.kind === "draw" ? " drew in " : " shoved ";
    return " " + pName(mover) + verb + pName(fallen) + (burned ? " into the Spyre." : " off the edge.");
  }
  var gameCounted = false;
  /* ---- Levels: cosmetic only. XP = points scored + 300 per win + 50 per game. ---- */
  var LEVELS = ["The Unprepared", "The Untested", "Ash-Footed", "Edge-Walker", "The Unbroken",
    "Ember-Sworn", "Stonebreaker", "Spyre-Touched", "Stone-Sworn", "Tower Warden",
    "Oathkeeper", "The Unflinching", "Sky-Gazer", "Crown-Breaker", "Iron Marshal",
    "Lord of the Ledge", "Ember Sovereign", "The Unfallen", "Starborn", "Spyre Eternal"];
  function xpTotal() { return (army.points || 0) + 300 * (army.wins || 0) + 50 * (army.games || 0); }
  function xpFor(n) { return 250 * n * (n - 1); } /* XP needed to reach level n */
  function levelOf(xp) { var n = 1; while (n < LEVELS.length && xp >= xpFor(n + 1)) { n++; } return n; }
  function levelLine() { var n = levelOf(xpTotal()); return "Level " + n + " \u00b7 " + LEVELS[n - 1]; }
  var lastGain = null, endWinner = null;
  /* White is the Light, Black is the Darkness. */
  function sideName(c) { return c === "w" ? "Dawn" : "Dusk"; }
  function sideWins(c) { return c ? sideName(c) + " prevails" : "Neither side prevails"; }
  function countGame(winner) {
    endWinner = winner || null; gameCountedAny = true;
    if (winner && hope[winner] && hope[winner].defy && !hope[winner].paid) {
      hope[winner].paid = true; score[winner] += 250;
      setTimeout(function () { try { callout("level", "Defied the odds!", "+250 \u00b7 They said you had no chance.", false); } catch (e) {} }, 400);
    }
    var mine = myColor();
    if (gameCounted || !keepsRecord() || !mine) { lastGain = null; return; }
    var before = xpTotal(), lvBefore = levelOf(before);
    gameCounted = true; army.games++; if (winner === mine) { army.wins++; }
    army.points = (army.points || 0) + score[mine];
    saveArmy();
    var after = xpTotal(), lvAfter = levelOf(after);
    lastGain = { xp: after - before, up: lvAfter > lvBefore, before: before, after: after, lvBefore: lvBefore, lvAfter: lvAfter,
      pts: score[mine], win: winner === mine ? 300 : 0, played: 50, result: winner === mine ? "win" : winner ? "loss" : "draw", shown: false };
    /* Level-ups are celebrated on the end card itself. */
  }
  function cleanArmy(a) {
    var o = {};
    armySlots().forEach(function (sl) { if (typeof a[sl.id] === "string") { o[sl.id] = a[sl.id].slice(0, 20); } });
    return o;
  }
  function queenId() { var q = armySlots().filter(function (sl) { return sl.type === "queen"; })[0]; return q ? q.id : ""; }
  function armySnap() { return JSON.stringify({ stats: army.stats, games: army.games, wins: army.wins, points: army.points || 0, counted: gameCounted }); }
  function armyRestore(js) {
    if (!js) { return; }
    var o = JSON.parse(js); army.stats = o.stats; army.games = o.games; army.wins = o.wins; army.points = o.points || 0; gameCounted = o.counted; saveArmy();
  }

  /* ---- setup editor ---- */
  var PALETTE_TYPES = ["archer", "spear", "highguard", "gargoyle", "mage", "queen", "infantry", "wraith", "brute"];
  function buildPalette() {
    var html = "";
    ["w", "b"].forEach(function (color) {
      html += '<span class="pal-label">' + (color === "w" ? "W" : "B") + "</span>";
      PALETTE_TYPES.forEach(function (type) {
        html += '<button type="button" class="pal-btn" data-color="' + color +
          '" data-type="' + type + '" aria-label="Place ' + colorName(color) +
          " " + NAME[type] + '"><span class="piece ' + color + " " + type + '">' +
          pieceSvg(type) + "</span></button>";
      });
    });
    paletteEl.innerHTML = html;
  }
  function updatePalette() {
    var btns = paletteEl.querySelectorAll(".pal-btn");
    for (var i = 0; i < btns.length; i++) {
      var on = toolType && btns[i].getAttribute("data-color") === toolColor &&
        btns[i].getAttribute("data-type") === toolType;
      btns[i].classList.toggle("tool-on", !!on);
    }
    eraseToolEl.classList.toggle("tool-on", !toolType);
  }
  function setupString() {
    var lines = ["Spyre setup (top row = Black side)"];
    for (var r = 0; r < 9; r++) {
      var row = "";
      for (var c = 0; c < 9; c++) {
        var p = board[r][c];
        row += isCorner(r, c) ? "#" :
          (p ? (p.color === "w" ? CODE[p.type] : CODE[p.type].toUpperCase()) : ".");
      }
      lines.push(row);
    }
    lines.push("White lowercase, Black UPPERCASE:");
    lines.push("a Birdsong, s Spear, g Gargoyle, h Templar,");
    lines.push("w Wall, q Empress, i Vanguard, . empty, # blocked corner");
    return lines.join("\n");
  }
  function updateSetupText() {
    if (!setupMode) { return; }
    var text = setupString();
    if (setupTextEl.value !== text) { setupTextEl.value = text; }
  }
  function setupHint(extra) {
    /* Kept short: the hint area is fixed-height so the board never
       shifts, and long text would clip on a phone. */
    return (extra ? extra + " " : "") +
      "Tap a palette piece, then tap squares to place it. " +
      "Tap a placed piece to remove or replace it.";
  }
  function enterSetup() {
    goLive();
    setupMode = true;
    RING = 0; ply = 0;
    moveSeq++; /* cancel any pending computer reply */
    selected = null;
    selectedMoves = [];
    pendingChoice = null;
    lastMove = null;
    gameOver = false;
    toolType = null; /* start on erase: tap pieces to take them off */
    setupPanelEl.hidden = false;
    setupEl.textContent = "Setup editor: on";
    ["restart", "undo", "mode"].forEach(function (id) {
      document.getElementById(id).disabled = true;
    });
    document.body.classList.add("setupOn");
    updatePalette();
    render("Setup", setupHint());
  }
  function exitSetup() {
    var queens = { w: 0, b: 0 };
    for (var r = 0; r < 9; r++) {
      for (var c = 0; c < 9; c++) {
        var p = board[r][c];
        if (p && p.type === "queen") { queens[p.color]++; }
      }
    }
    if (queens.w !== 1 || queens.b !== 1) {
      render("Setup", setupHint("Play needs one White Empress and one Black " +
        "Empress (now White " + queens.w + ", Black " + queens.b + ")."));
      return;
    }
    if (!legalMoves(board, "w").length) {
      render("Setup", setupHint("White has no legal moves from here, so this cannot start a game."));
      return;
    }
    setupMode = false;
    setupPanelEl.hidden = true;
    setupEl.textContent = "Setup editor: off";
    ["restart", "undo", "mode"].forEach(function (id) {
      document.getElementById(id).disabled = false;
    });
    document.body.classList.remove("setupOn");
    turn = "w";
    RING = 0; ply = 0; moveLog = []; resetClock();
    selected = null;
    selectedMoves = [];
    pendingChoice = null;
    lastMove = null;
    gameOver = false;
    undoStack = [];
    moveSeq++;
    seen = {};
    seen[boardKey(board, turn)] = 1;
    render("White to move",
      "Playing from your setup. Tap a White piece." +
      (vsComputer ? "" : " Two players, same device."));
  }
  function setupTap(r, c) {
    if (isCorner(r, c)) {
      render("Setup", setupHint("Corners are blocked, nothing goes there."));
      return;
    }
    var p = board[r][c];
    var note;
    if (!toolType) {
      if (!p) { render("Setup", setupHint("Erase is selected.")); return; }
      board[r][c] = null;
      note = "Removed " + colorName(p.color) + " " + NAME[p.type] + ".";
    } else if (p && p.color === toolColor && p.type === toolType) {
      board[r][c] = null;
      note = "Removed " + colorName(p.color) + " " + NAME[p.type] + ".";
    } else {
      board[r][c] = { type: toolType, color: toolColor };
      note = (p ? "Replaced " + colorName(p.color) + " " + NAME[p.type] + " with " : "Placed ") +
        colorName(toolColor) + " " + NAME[toolType] + ".";
    }
    render("Setup", setupHint(note));
  }

  /* Board squares are built once and updated in place. Rebuilding the
     board DOM on every move made the board flicker/shake; now only the
     squares whose piece, marker, or highlight changed are touched,
     and the board element itself never moves or resizes. */
  var squareEls = [], squareState = [];
  function buildBoard() {
    for (var r = 0; r < 9; r++) {
      squareEls.push([]);
      squareState.push([]);
      for (var c = 0; c < 9; c++) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = isCorner(r, c) ? "sq corner" : "sq";
        btn.setAttribute("data-r", r);
        btn.setAttribute("data-c", c);
        btn.setAttribute("aria-label",
          isCorner(r, c) ? "blocked corner" : "empty");
        var pieceEl = document.createElement("span");
        var markerEl = document.createElement("span");
        btn.appendChild(pieceEl);
        btn.appendChild(markerEl);
        if (c === 0) {
          var rk = document.createElement("span");
          rk.className = "coord rank"; rk.textContent = String(9 - r);
          btn.appendChild(rk);
        }
        if (r === 8) {
          var fl = document.createElement("span");
          fl.className = "coord file"; fl.textContent = "abcdefghi"[c];
          btn.appendChild(fl);
        }
        boardEl.appendChild(btn);
        squareEls[r].push({ btn: btn, piece: pieceEl, marker: markerEl });
        squareState[r].push({ piece: "", marker: "",
          cls: isCorner(r, c) ? "sq corner" : "sq", pop: 0 });
      }
    }
    boardEl.appendChild(choiceEl);
    var arcNS = "http://www.w3.org/2000/svg";
    gazeLayer = document.createElementNS(arcNS, "svg");
    gazeLayer.setAttribute("id", "gazeLayer"); gazeLayer.setAttribute("viewBox", "0 0 100 100"); gazeLayer.setAttribute("preserveAspectRatio", "none");
    boardEl.appendChild(gazeLayer);
    wardLayer = document.createElementNS(arcNS, "svg");
    wardLayer.setAttribute("id", "wardLayer"); wardLayer.setAttribute("viewBox", "0 0 100 100"); wardLayer.setAttribute("preserveAspectRatio", "none");
    boardEl.appendChild(wardLayer);
    arcLayer = document.createElementNS(arcNS, "svg");
    arcLayer.setAttribute("id", "arcLayer");
    boardEl.appendChild(arcLayer);
  }
  /* "Cornered": like check in chess. The side to move has an Empress
     the opponent could throw off the tower on their next move. Shown in
     red on her square; only then may she step 1 square. */
  var teeterKey = null, teeterAt = null;
  function findTeeter() {
    if (setupMode || gameOver || !board) { return null; }
    var key = boardKey(board, turn) + RING;
    if (key === teeterKey) { return teeterAt; }
    teeterKey = key;
    teeterAt = isCornered(board, turn) ? queenPos(board, turn) : null;
    return teeterAt;
  }
  var lastCueCorner = null, lastCueWarn = -1;
  /* Pieces of the side to move that the enemy could knock off or burn with
     its next move: they wobble, so danger is visible at a glance. */
  var dangerKey = null, dangerCache = {};
  function findDanger() {
    if (setupMode || gameOver || !board || viewIndex !== null) { return {}; }
    var key = boardKey(board, turn) + RING;
    if (key === dangerKey) { return dangerCache; }
    dangerKey = key; dangerCache = {};
    var pos = new Map();
    for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) { if (board[r][c]) { pos.set(board[r][c], r + "," + c); } } }
    var foe = turn === "w" ? "b" : "w";
    try {
      legalMoves(board, foe).forEach(function (m) {
        var res = applyMove(board, m);
        if (res.fallen && res.fallen.color === turn && pos.has(res.fallen)) { dangerCache[pos.get(res.fallen)] = true; }
      });
    } catch (e) {}
    return dangerCache;
  }
  /* ---- the pyre: pixel-art fire in the center after the collapse ---- */
  var FIRE = [[
    "................","......r.........",".....ro..r......","..r..oor.o......","..o.royyoro..r..",
    "..oroyyyyoor.o..",".roooyywwyyoooo.",".oyyyywwwwyyyyo.",".oyywwwwwwwwyyo.","..oyywwwwwwyyo..",
    "...ooyyyyyyoo...","..bbdooooooddbb.",".bbbbdd..ddbbbb.","..ddbbbbbbbbdd..",".bbbbddbbddbbbb.","................"],[
    "................","........r.......","....r..or.......","....o.roo...r...",".r..oryyoo..o...",
    ".o.royyyyo.ro...",".oooyyywyyoooor.",".oyyyywwwwyyyyo.",".oyywwwwwwwwyyo.","..oyywwwwwwyyo..",
    "...ooyyyyyyoo...","..bbdooooooddbb.",".bbbbdd..ddbbbb.","..ddbbbbbbbbdd..",".bbbbddbbddbbbb.","................"]];
  var FIRE_PAL = { r: "#000000", o: "#1c1c1c", y: "#7a7a7a", w: "#ffffff", b: "#000000", d: "#4a4a4a" };
  function fireUri(grid, logs) {
    var rects = "";
    grid.forEach(function (row, y) {
      for (var x = 0; x < 16; x++) {
        var ch = row.charAt(x);
        if (!FIRE_PAL[ch] || (!logs && (ch === "b" || ch === "d"))) { continue; }
        rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + FIRE_PAL[ch] + '"/>';
      }
    });
    return "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">' + rects + "</svg>") + "\")";
  }
  /* Volcano pyre: a pixel crater (same color as the app around it) with a
     molten lava pool inside, two frames that swap. */
  var VOLC = [["LLLLLLLLLLLLLLLL", "LttttttttttttttL", "LsttttttttttttsL", "LssttttttttttssL", "LssSccccccccSssL", "LssScRcRRRccSssL", "LssSRcRYYOcRSssL", "LssSROYYYYORSssL", "LssSOOYWYYOOSssL", "LssSROWWWYOOSssL", "LssSROYYYOORSssL", "LssSROOOYORcSssL", "LssBBBBBBBBBBssL", "LsBBBBBBBBBBBBsL", "LbbbbbbbbbbbbbbL", "LLLLLLLLLLLLLLLL"], ["LLLLLLLLLLLLLLLL", "LttttttttttttttL", "LsttttttttttttsL", "LssttttttttttssL", "LssSccccccccSssL", "LssSccRRRRccSssL", "LssScROOYORRSssL", "LssSRRYYYYOOSssL", "LssSROYWYYORSssL", "LssSROYYYWORSssL", "LssSROYYYOORSssL", "LssScROOOOORSssL", "LssBBBBBBBBBBssL", "LsBBBBBBBBBBBBsL", "LbbbbbbbbbbbbbbL", "LLLLLLLLLLLLLLLL"]];
  var VOLC_PAL = { L: "#3d3b38", t: "#0e0d0c", s: "#24211f", S: "#3a1c12", b: "#4a2414", B: "#7a3214", c: "#4a1206", R: "#a82a08", O: "#f0600e", Y: "#ffb02e", W: "#fff0b0" };
  function volcUri(g) {
    var rects = "";
    for (var y = 0; y < g.length; y++) { for (var x = 0; x < g[y].length; x++) { var ch = g[y][x];
      if (VOLC_PAL[ch]) { rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + VOLC_PAL[ch] + '"/>'; } } }
    return "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">' + rects + "</svg>") + "\")";
  }
  (function () {
    var st = document.createElement("style");
    st.textContent =
      /* The pyre: a hole into an ancient volcano. Same color as the app
         background, deep crater rim, molten glow pulsing up from below,
         and embers drifting out. */
      ".sq.pyre, .sq.dk.pyre, .sq.pyre.last { background: #000000; }" +
      ".sq.pyre .coord { color: #6f6d6a; }" +
      ".piece, .dot, .ring, .xmark { z-index: 2; }" +
      "#pyreFx, #pyreEm { position: absolute; left: 44.444%; top: 44.444%; width: 11.111%; height: 11.111%; z-index: 1; pointer-events: none; }" +
      "#pyreFx, #pyreEm { filter: hue-rotate(245deg) saturate(1.4) brightness(1.1); }" +
      "#pyreEm { z-index: 5; } #board.flipped #pyreFx, #board.flipped #pyreEm { transform: rotate(180deg); }" +
      "#pyreFx .glow { position: absolute; inset: 22% 22% 16%; border-radius: 50%; background: radial-gradient(circle, rgba(255,160,50,0.55) 0, rgba(255,80,20,0) 70%); mix-blend-mode: screen; animation: lavaGlow 2.6s ease-in-out infinite; }" +
      "#pyreFx { overflow: hidden; } #pyreFx .hole { position: absolute; inset: 0; background: " + volcUri(VOLC[0]) + " center / 100% no-repeat; image-rendering: pixelated;" +
      " animation: lavaFrames 0.9s steps(1) infinite, pitPulse 2.6s ease-in-out infinite; }" +
      "@keyframes pitPulse { 0%, 100% { filter: brightness(0.85); } 50% { filter: brightness(1.2); } }" +
      "@keyframes lavaFrames { 0% { background-image: " + volcUri(VOLC[0]) + "; } 50% { background-image: " + volcUri(VOLC[1]) + "; } }" +
      "@keyframes lavaGlow { 0%, 100% { opacity: 0.7; transform: scale(0.92); } 50% { opacity: 1; transform: scale(1.06); } }" +
      "#pyreEm .em { position: absolute; width: 4px; height: 4px; top: 45%; background: #ffd27a; box-shadow: 0 0 5px 1px #ff6a10; opacity: 0; animation: emberRise linear infinite; }" +
      "#pyreEm .em.s { width: 3px; height: 3px; background: #ff8a1e; }" +
      "@keyframes emberRise { 0% { top: 45%; opacity: 0; transform: translateX(0); } 12% { opacity: 1; }" +
      " 50% { transform: translateX(var(--dx)); } 80% { opacity: 0.8; } 100% { top: -230%; opacity: 0; transform: translateX(calc(var(--dx) * -0.6)); } }" +
      ".fxFlame { position: absolute; inset: -10% 0 10%; background: " + fireUri(FIRE[0], false) + " center / 100% no-repeat; animation: pyreFlick2 0.18s steps(1) infinite; image-rendering: pixelated; filter: sepia(1) saturate(8) hue-rotate(230deg) drop-shadow(0 0 4px #b040ff); }" +
      "@keyframes pyreFlick2 { 0% { background-image: " + fireUri(FIRE[0], false) + "; } 50% { background-image: " + fireUri(FIRE[1], false) + "; } }" +
      ".fxGhost.burning .piece { animation: burnPiece 1.6s steps(8) forwards; }" +
      "@keyframes burnPiece { 0% { filter: none; transform: none; opacity: 1; }" +
      " 20% { filter: sepia(1) saturate(6) hue-rotate(-20deg) brightness(1.5); }" +
      " 60% { filter: sepia(1) saturate(4) hue-rotate(-25deg) brightness(0.45); transform: scale(0.8) translateY(6%); opacity: 1; }" +
      " 100% { filter: brightness(0); transform: scale(0.3) translateY(30%); opacity: 0; } }" +
      "@media (prefers-reduced-motion: reduce) { #pyreFx *, .fxFlame { animation: none !important; } #pyreEm { display: none; } }";
    document.head.appendChild(st);
  })();
  var SKULL = ["................","................",".....KKKKKKK....","....KWWWWWWWK...","...KWWWWWWWWWK..",
    "...KWWWWWWWWWK..","...KWKKKWKKKWK..","...KWKKKWKKKWK..","...KWWWWKWWWWK..","....KWWKKKWWK...",
    ".....KWWWWWK....",".....KWKWKWK....",".....KKKKKKK....","................","................","................"];
  function skullUri() {
    var rects = "";
    SKULL.forEach(function (row, y) {
      for (var x = 0; x < 16; x++) {
        var ch = row.charAt(x);
        if (ch === "K" || ch === "W") { rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + (ch === "K" ? "#000" : "#fff") + '"/>'; }
      }
    });
    return "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">' + rects + "</svg>") + "\")";
  }
  (function () {
    var st = document.createElement("style");
    st.textContent = ".fxSkull { position: absolute; inset: 0; background: " + skullUri() + " center / 100% no-repeat; image-rendering: pixelated;" +
      " animation: skullFade 1.6s ease-out forwards; }" +
      "@keyframes skullFade { 0% { opacity: 0; transform: scale(0.6); } 15% { opacity: 1; transform: scale(1.05); }" +
      " 45% { opacity: 1; transform: scale(1) translateY(-4%); } 100% { opacity: 0; transform: translateY(-45%); } }" +
      "#board.flipped .fxSkull { transform: rotate(180deg); animation-name: skullFadeF; }" +
      ".leapmark { position: absolute; inset: 22%; background: " + skullUri() + " center / 100% no-repeat; image-rendering: pixelated; opacity: 0.75; pointer-events: none; }" +
      ".sq:not(.gone):not(.corner) .leapmark { inset: 0 0 auto auto; width: 34%; height: 34%; opacity: 0.9; }" +
      "#board.flipped .leapmark { transform: rotate(180deg); }" +
      "@keyframes skullFadeF { 0% { opacity: 0; transform: rotate(180deg) scale(0.6); } 15% { opacity: 1; transform: rotate(180deg) scale(1.05); }" +
      " 45% { opacity: 1; transform: rotate(180deg) translateY(4%); } 100% { opacity: 0; transform: rotate(180deg) translateY(45%); } }";
    document.head.appendChild(st);
  })();
  function burnFx(f, S) {
    var g = document.createElement("div");
    g.className = "fxGhost";
    g.style.left = (f.c * S) + "px"; g.style.top = (f.r * S) + "px";
    g.style.width = g.style.height = S + "px";
    g.innerHTML = '<span class="piece ' + f.p.color + " " + f.p.type + '">' + pieceSvg(f.p.type) + "</span>";
    boardEl.appendChild(g);
    void g.offsetWidth;
    g.style.transition = "transform 260ms ease-out " + f.delay + "ms";
    g.style.transform = "translate(" + ((4 - f.c) * S) + "px," + ((4 - f.r) * S) + "px)";
    /* The Spyre takes it: the piece flares with violet light, stretches
       up into the pillar and dissolves into wisps. */
    setTimeout(function () {
      g.style.setProperty("--up", boardEl.classList.contains("flipped") ? "1" : "-1");
      g.classList.add("dissolving");
      spyreWisps();
      if (pillarEl) { pillarEl.classList.remove("surge"); void pillarEl.offsetWidth; pillarEl.classList.add("surge"); }
      if (typeof SpyreVFX !== "undefined") { SpyreVFX.surge(); }
      cueSound("burn");
      if (soundOn) { var Sx = sfxCtx(); if (Sx) { var t0 = Sx.ctx.currentTime + 0.02;
        hiss(Sx, t0, 1.6, "bandpass", 600, 5000, 3, 0.25, 0.5, 0.8);
        [523.25, 783.99, 1046.5].forEach(function (fq, i) { tone(Sx, t0 + 0.15 + i * 0.12, "sine", fq, fq * 1.5, 1.3, 0.05, 1, 0.5, 0.9); }); } }
    }, 260 + f.delay);
    setTimeout(function () { g.remove(); }, 2200 + f.delay);
  }
  var doomShown = null;
  function renderDoom() {
    var el = document.getElementById("doom");
    /* Counted in full moves (one each), matching the big center countdown. */
    var left = Math.ceil(crumbleLeft(ply) / 2);
    var show = !setupMode && !gameOver && viewIndex === null && RING < MAX_RING && left >= 1 && left <= 5;
    el.hidden = !show;
    if (!show) { doomShown = null; return; }
    if (doomShown !== left) {
      el.querySelector("b").textContent = left === 1 ? "Last move" : String(left);
      el.querySelector("small").textContent = left === 1 ? "Before the collapse" : "Moves to collapse";
      el.classList.toggle("last", left === 1);
      el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick");
      if (doomShown !== null || left === 5) {
        boardEl.classList.remove("quake"); void boardEl.offsetWidth; boardEl.classList.add("quake");
        setTimeout(function () { boardEl.classList.remove("quake"); }, 340);
      }
      doomShown = left;
    }
  }

  /* ---- Piece card (for beginners): select a piece and its pixel-art
     portrait shows under the board (to the right of it on desktop), with
     its role and every move it can make, taken from How to play. Light and
     dark armies each get their own palette. Portraits are 20x20 maps (left
     half, mirrored), drawn once to a canvas and cached. ---- */
  var PX_MAP = {"queen":["...g.....g","...gg...gg","...ggg.ggg","...ggggggg","...gggggrr","..nnnnnnnn",".nnsssssss",".nssssssss",".nssooosss",".nsseeosss",".nssssssss",".nsssssssS",".nssssssss",".nssssssmm",".nnsssssss",".nnnSsssss","..nn.Sssss","...aaaSsss","..aaaaaagg",".aaaaaaagr"],"highguard":["..........","....oooooo","...oaaaaaa","..oaaaahhh","..oaaaaaah","..oaaaaaaa","..oaaaaaaa","..oaaooooo","..oaaoeeeo","..oaaooooo","..oaaaaaoo","..oaaaaaoo","..oaaaaaoo","..oaaaaaoo","..obaaaaoo","...obaaaoo","...obbaaaa",".ooggggggg","oaaaaaaaaa","aaaaaaaaaa"],"infantry":[".........o","........oh","........oh",".......oah",".......oaa","....oooaaa","...oaaaaaa","..oaaaaaaa","..oaaaaaaa","..oaaaaaaa","..oaaooooo","..oaaoeeee","..oaaooooo","..oaaaaaao","..oaaaaaao","..obaaaaao","...obbaaao","..oggggggg",".oaaaaaaaa","oaaaaaaaaa"],"brute":["..........","....oooooo","...osssssh","..ossssshh","..osssssss",".ossssssss",".osoooosss",".ossseesss",".osssssssS","ossssssssS","oSsssssssS","oSsssssmmm","oSssssmwww",".oSsssmmmm",".oSSssssss","ooSSSSssss","aaoSSSSSss","aaaooSSSSS","aaaaaoooss","aaaaaaaaoo"],"archer":["..........","......nnnn","hh...nnnnn","hhhh.nnnnn","ahhhhnnnnn","baahhhnnss","hhaahhnsss","bhhaahnsss",".bbhahnoes","..bbbnssss","...nnssssS","...nnsssss","...nnssssm","...nnnssss","...nnnnsss","..nnnnoSss","..nnoaabbb","..noaagbbb","..oaaaagbb",".oaaaaaagb"],"mage":["........oo",".......oaa","......oaaa",".....oaaaa","....oaaaaa","...oaaaaag","...oaaaagr","..oaaabbbg","..oaabssss","..oabsssss","..oabseess","..oabsssss","..oabssssS","..oabsssss","..oaabssmm","..oaaabsss",".oaaaaabbs",".oaaaaaaab","oaaaaaaaaa","aaaaaaaaga"],"wraith":[".......ooo",".....ooaaa","....oaaaaa","...oaaaaaa","..oaaaaaaa","..oaaabbbb","..oaabmmmm",".oaabmmmmm",".oaabmmmmm",".oaabmmeem",".oaabmmeem",".oaabmmmmm",".oaabmmmmm",".oaaabmmmm","oaaaaabbbm","oaaaaaaaab","oaaaaaaaaa","oaaaaagaaa","oaaaaagaaa","ogaaaaagaa"],"gargoyle":["..........","......oooo",".....osSsS","...oooSsss","..oSSoosss","...ooSosss","o....oSSSS","So...oSmeS","SSo..oSsss","SSSo.oSssS","SSSSooSSmS","SSSSSoSsss","oSSSSoSmmm",".oSoSoSwmw","..o.ooSmmm",".....oSSSS","....oSSSSS","...oSSSSSS","..oSSSSSSS",".oSSSSSSSS"],"archer_b":["o.........","oo.....nnn","oho...nnnn","oaho.nnnnn","ohaaonnnnn","oahahonnss",".ohaaonsss","..oaoonsss","...o.nnoes","....nnssss","...nnssssS","...nnsssss","...nnssssm","...nnnssss","...nnnnsss","..nnnnoSss","..nnoaabbb","..noaagbbb","..oaaaagbb",".oaaaaaagb"]};
  var PX_GARG = {"w":{"s":"#b8b1a5","S":"#857e73","e":"#ffb02e","m":"#2a2622"},"b":{"s":"#6d6274","S":"#463d4d","e":"#c99bff","m":"#0e0a12"}}; /* the Gargoyle is carved stone */
  var PX_PAL = {"w":{".":null,"o":"#1a1210","a":"#efe3c8","b":"#c9b48c","h":"#fffaf0","s":"#e8b78a","S":"#bf8a5e","e":"#2a1a12","g":"#d9a531","r":"#2fd18a","m":"#2a1418","n":"#7a4a28","w":"#ffffff"},"b":{".":null,"o":"#08050a","a":"#4a3c52","b":"#241b28","h":"#6c5a74","s":"#b9a2bd","S":"#86688d","e":"#c99bff","g":"#9b5cff","r":"#c98bff","m":"#120a16","n":"#1a1020","w":"#efe6f7"}};
  var PX_BG = {"w":["#9a7448","#6b4a2a"],"b":["#2a1640","#12091c"]};
  var PIECE_ROLE = { queen: "The objective", highguard: "Tank \u00b7 bodyguard", infantry: "Striker", spear: "Striker", brute: "The Last Dimlit",
    archer: "The Heartstring", mage: "Support", wraith: "of the Eldspoke", gargoyle: "Assassin \u00b7 utility" };
  /* Short and simple, for a glance mid-game (the full rules live in How to play). */
  var CARD_MOVES = {
    queen: [["shove", "Moved by allies", "Your pieces can shove or swap her to safety."], ["swap", "Protect her", "Lose her and you lose."]],
    highguard: [["recall", "Recall", "Once a game: swaps with her from anywhere."], ["swap", "Swap", "Swaps with her when beside her."], ["shield", "Shield", "Arrows can't pin or push him."]],
    infantry: [["move", "Charge", "Moves 1 or 2 squares in a line."], ["shove", "Shove", "Runs into a piece and shoves it 1."]],
    brute: [["shove", "Light Touch", "Shoves 1 piece, or a row of 2."], ["move", "Step", "Steps 1, any way."]],
    archer: [["shoot", "Perfect Pitch", "Fires straight or diagonal, any distance. Knocks the target back 1 and pins it."], ["move", "Step & shove", "Steps 1, shoves 1."]],
    mage: [["raise", "Raise the dead", "Gives his life to bring a fallen piece back."], ["stone", "Petrify-proof", "The Neverbourne can't petrify him."], ["move", "Step & shove", "Steps 1, shoves 1."]],
    wraith: [["stone", "Stilltongue", "Passive: enemies straight beside it are struck with fear and turn to stone."], ["jump", "L-leap", "Leaps in an L, over anything."]],
    gargoyle: [["sacrifice", "Sacrifice", "Enemy in front, drop behind him: he falls back and drags it down."], ["jump", "Jump 2", "Leaps 2 squares, over pieces."], ["pull", "Pull", "Steps back and drags a piece in."]]
  };
  /* The first row of each card is the piece's special (highlighted); the
     Empress has none. One short weakness line sits at the bottom, muted. */
  var CARD_SPECIAL = { highguard: 1, infantry: 1, brute: 1, archer: 1, mage: 1, wraith: 1, gargoyle: 1 };
  var CARD_WEAK = {
    queen: "Can't move on her own.",
    highguard: "Slow, and can still be shoved.",
    infantry: "Straight lines only.",
    brute: "Slow. Arrows and the Neverbourne stop him.",
    archer: "Templars shrug off her arrows.",
    mage: "Raising costs his life.",
    wraith: "Never shoves or pulls.",
    gargoyle: "Sacrifice costs his life."
  };
  var CARD_ICON = {
    shield: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round'><path d='M12 3l7 2.8V11c0 4.8-3 8.2-7 10-4-1.8-7-5.2-7-10V5.8z'/><path d='M12 8v8M8.8 11.5h6.4'/></svg>",
    stone: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round'><rect x='4' y='4' width='16' height='16' rx='2'/><path d='M4 12l5-2 3 4 4-3 4 2M10 4l1 6'/></svg>",
    noshove: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round'><circle cx='12' cy='12' r='8.5'/><path d='M6 18L18 6'/></svg>",
    /* weakness: a cracked shield */
    weak: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><path d='M12 3l7 2.8V11c0 4.8-3 8.2-7 10-4-1.8-7-5.2-7-10V5.8z'/><path d='M12 3.5l-1.5 5 3 2.5-2.5 4 1.5 5'/></svg>"
  };
  var pxCache = {};
  /* Frames, NES Punch-Out style: the head bobs a pixel (breathing), the
     eyes blink now and then, and gold or gem pixels glint. */
  function portraitURL(type, color, fx) {
    fx = fx || {};
    var key = type + color + (fx.bob ? "b" : "") + (fx.blink ? "k" : "") + (fx.glint ? "g" : ""); if (pxCache[key]) { return pxCache[key]; }
    var base = type === "spear" ? "infantry" : type === "wall" ? "mage" : type;
    var rows = (color === "b" && PX_MAP[base + "_b"]) || PX_MAP[base] || PX_MAP.infantry, pal = {}; /* _b: a dark-army version (the Birdsong's bat-wing ears) */
    Object.keys(PX_PAL[color]).forEach(function (k) { pal[k] = PX_PAL[color][k]; });
    if (type === "wraith" && color === "w") { pal.e = "#ffd86a"; }
    if (type === "gargoyle") { Object.keys(PX_GARG[color]).forEach(function (k) { pal[k] = PX_GARG[color][k]; }); }
    if (fx.blink) { pal.e = (type === "highguard" || type === "infantry" || type === "spear" || type === "wraith") ? pal.o : pal.S; }
    if (fx.glint) { pal.g = "#fffbe8"; pal.r = "#ffffff"; }
    var cv = document.createElement("canvas"); cv.width = 20; cv.height = 20;
    var x = cv.getContext("2d"), gr = x.createLinearGradient(0, 0, 0, 20);
    gr.addColorStop(0, PX_BG[color][0]); gr.addColorStop(1, PX_BG[color][1]); x.fillStyle = gr; x.fillRect(0, 0, 20, 20);
    var full = rows.map(function (half) { return half + half.split("").reverse().join(""); });
    if (fx.bob) { /* head (top 15 rows) dips a pixel; shoulders stay put */
      var head = full.slice(0, 15), rest = full.slice(15);
      full = ["...................."].concat(head).concat(rest.slice(1));
    }
    full.forEach(function (row, y) {
      for (var i = 0; i < 20; i++) { var c = pal[row[i]]; if (c) { x.fillStyle = c; x.fillRect(i, y, 1, 1); } }
    });
    return (pxCache[key] = cv.toDataURL());
  }
  var pxAnim = { t: 0, blinkAt: 18, glintAt: 30, timer: null };
  function pxAnimTick() {
    var img = pieceCardEl && pieceCardEl.querySelector(".pcArt img");
    if (!img || !img.dataset.type || document.hidden) { return; }
    var A = pxAnim; A.t++;
    var bob = Math.floor(A.t / 5) % 2 === 1;
    var blink = A.t >= A.blinkAt && A.t < A.blinkAt + 2;
    if (A.t >= A.blinkAt + 2) { A.blinkAt = A.t + 14 + Math.floor(Math.random() * 22); }
    var glint = A.t >= A.glintAt && A.t < A.glintAt + 2;
    if (A.t >= A.glintAt + 2) { A.glintAt = A.t + 20 + Math.floor(Math.random() * 25); }
    var src = portraitURL(img.dataset.type, img.dataset.color, { bob: bob, blink: blink, glint: glint });
    if (img.getAttribute("src") !== src) { img.setAttribute("src", src); }
  }
  try { if (!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) { pxAnim.timer = setInterval(pxAnimTick, 120); } } catch (e) {}
  var pieceCardEl = document.getElementById("pieceCard"), pieceCardKey = "", cardAt = null;
  function renderPieceCard() {
    if (!pieceCardEl) { return; }
    var at = selected || cardAt;
    var p = at && board[at.r] && board[at.r][at.c];
    var key = p ? p.type + p.color + (p.stomped ? "s" : "") : "";
    if (key === pieceCardKey) { return; }
    pieceCardKey = key;
    if (!p) { pieceCardEl.className = "empty"; pieceCardEl.innerHTML = '<div class="pcArt"></div><div class="pcHead"><small class="pcRole">Tap a piece to see who it is and how it moves.</small></div>'; return; }
    var t = p.type === "spear" ? "infantry" : p.type;
    var lines = (CARD_MOVES[t] || []).map(function (l, i) {
      var sp = i < (CARD_SPECIAL[t] || 0);
      if (l[0] === "stomp" && p.stomped) { l = [l[0], l[1], "Used: he's made his hole."]; }
      return '<div class="pcRow' + (sp ? " pcSpecial" : "") + '"><span class="pcIco">' + (CARD_ICON[l[0]] || ACT_ICON[l[0]] || "") + '</span><span>' +
        (sp ? '<i class="pcTag">Special</i>' : "") + '<b>' + l[1] + "</b><small>" + l[2] + "</small></span></div>";
    }).join("");
    /* the weakness sits in the header, right of the name, so the card keeps its height */
    var SHOW_WEAK = false; /* Dec 23: Bobby dropped the weakness line from cards */
    var weak = SHOW_WEAK && CARD_WEAK[t] ? '<span class="pcWeakH"><span class="pcIco">' + CARD_ICON.weak + '</span><span><b>Weakness</b><small>' + CARD_WEAK[t] + "</small></span></span>" : "";
    pieceCardEl.className = p.color === "w" ? "light" : "dark";
    pxAnim.t = 0; pxAnim.blinkAt = 12 + Math.floor(Math.random() * 10);
    pieceCardEl.innerHTML = '<div class="pcArt"><img alt="" data-type="' + p.type + '" data-color="' + p.color + '" src="' + portraitURL(p.type, p.color) + '"></div>' +
      '<div class="pcHead"><span class="pcSil"><span class="piece ' + p.color + " " + p.type + '">' + pieceSvg(p.type) + '</span></span><span><b class="pcName">' + (p.type === "wraith" ? "The Neverbourne" : (NAME[p.type] || p.type)) + '</b><small class="pcRole">' + (PIECE_ROLE[p.type] || "") + "</small></span>" + weak + "</div>" +
      '<div class="pcRows">' + lines + "</div>";
  }
  function pinBeam(sq, on) {
    var bm = sq.querySelector(".pinBeam"), sh = sq.querySelector(".pinShadow");
    if (!on) { if (bm) { bm.remove(); } if (sh) { sh.remove(); } return; }
    if (!bm) {
      bm = document.createElement("span"); bm.className = "pinBeam"; bm.setAttribute("aria-hidden", "true");
      bm.innerHTML = "<i></i><b></b>";
      sh = document.createElement("span"); sh.className = "pinShadow"; sh.setAttribute("aria-hidden", "true");
      sq.appendChild(sh); sq.appendChild(bm);
    }
    bm.style.setProperty("--up", on.r); bm.style.setProperty("--down", 8 - on.r);
    bm.style.setProperty("--pin-delay", on.delay + "ms"); sh.style.setProperty("--pin-delay", on.delay + "ms");
  }
  function render(status, hint) {
    useHoles(board);
    try { renderPieceCard(); } catch (e) {}
    renderDoom();
    renderEdgeGlow();
    applyZoom();
    setTimeout(pillarKick, 0);
    PYRE_LIT = ply >= PYRE_AT || forceSpyre;
    if (puzzleMode) { setTimeout(puzzleReferee, 0); }
    /* The volcano: one overlay over the center square that spills onto the
       squares around it, with embers rising out of it. */
    var pyreFx = document.getElementById("pyreFx");
    if (!pyreFx) {
      pyreFx = document.createElement("div"); pyreFx.id = "pyreFx"; pyreFx.setAttribute("aria-hidden", "true");
      pyreFx.innerHTML = '<div class="glow"></div><div class="hole"></div>';
      /* Embers float above the pieces, in their own layer. */
      var eh = "";
      for (var ei = 0; ei < 14; ei++) {
        eh += '<i class="em' + (ei % 3 ? " s" : "") + '" style="left:' + (18 + (ei * 37) % 64) + '%;--dx:' + (((ei * 53) % 19) - 9) + 'px;animation-duration:' +
          (1.6 + (ei * 0.29) % 1.5).toFixed(2) + 's;animation-delay:' + (-(ei * 0.41) % 2.4).toFixed(2) + 's"></i>';
      }
      boardEl.appendChild(pyreFx);
      var pyreEm = document.createElement("div"); pyreEm.id = "pyreEm"; pyreEm.setAttribute("aria-hidden", "true");
      pyreEm.innerHTML = eh; boardEl.appendChild(pyreEm);
    }
    var pyreShow = PYRE_LIT && Date.now() >= pyreRevealAt;
    pyreFx.hidden = !pyreShow;
    drawPlans();
    document.getElementById("pyreEm").hidden = !pyreShow;
    var flip = online && online.ready ? online.myColor === "b" : !vsComputer && !setupMode && turn === "b";
    if (boardEl.classList.contains("flipped") !== flip) {
      boardEl.classList.toggle("flipped", flip);
      /* The moving player's bar sits below the board. */
      var bw = document.getElementById("barW"), bb = document.getElementById("barB");
      boardEl.parentNode.insertBefore(flip ? bw : bb, boardEl);
      boardEl.parentNode.insertBefore(flip ? bb : bw, boardEl.nextSibling);
    }
    var tt = viewIndex === null ? findTeeter() : null;
    var dangerSet = findDanger();
    /* Protection spell: glow on the 4 squares straight beside each active Mage. */
    var wardSet = {}, wardHit = {};
    if (!setupMode) {
      for (var wr0 = 0; wr0 < 9; wr0++) { for (var wc0 = 0; wc0 < 9; wc0++) {
        var wm = board[wr0][wc0];
        if (!wm || wm.type !== "mage" || wm.pinned || haunted(board, wr0, wc0, wm.color)) { continue; }
        var mageSel = selected && selected.r === wr0 && selected.c === wc0;
        [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
          var a = wr0 + d[0], b = wc0 + d[1];
          if (!inside(a, b) || (RING > 0 && isCorner(a, b)) || (PYRE_LIT && a === 4 && b === 4)) { return; }
          /* The bar shows only while this Mage is selected. */
          if (mageSel) { wardSet[a + "," + b] = wm.color; }
          /* Otherwise only the ally the spell is saving right now glows. */
          var al = board[a][b];
          if ((d[0] !== 0 || d[1] !== 0) && al && al.color === wm.color && al.type !== "wraith" && al.type !== "wall" && al.type !== "queen") {
            for (var wq = 0; wq < 4; wq++) {
              var xr = a + [1, -1, 0, 0][wq], xc = b + [0, 0, 1, -1][wq];
              var xw = inside(xr, xc) && board[xr][xc];
              if (xw && xw.type === "wraith" && xw.color !== wm.color && !xw.pinned) { wardHit[a + "," + b] = true; break; }
            }
          }
        });
      } }
    }
    var ck = tt ? turn + ply : null;
    if (ck && ck !== lastCueCorner && !gameOver) {
      cueSound("cornered");
      { callout("queen", "Cornered!", (myColor() && turn === myColor() && (vsComputer || online) ? "Your" : colorName(turn) + "'s") + " Empress is one push from death.", !hitsMe({ color: turn })); }
      var mine = !vsComputer || turn === "w";
      setTimeout(function () { say(mine ? "cornered_you" : "cornered_them", true); }, 50);
    }
    lastCueCorner = ck;
    /* Every move of the last 5 before the collapse: a deep rumble that
       grows louder as it gets closer. */
    var cl = crumbleLeft(ply);
    if (!setupMode && viewIndex === null && !gameOver && RING < MAX_RING && cl <= 5 && lastCueWarn !== ply) {
      lastCueWarn = ply; cueSound("warn", 1 - (cl - 1) / 5);
      if (cl === 10) { setTimeout(function () { say("collapse_warn", true); }, 50); }
    }
    var pl = PYRE_AT - ply;
    if (pl > 10) { lastBigCount = -1; }
    if (!setupMode && viewIndex === null && !gameOver && !PYRE_LIT && pl > 0 && pl <= 10 && pl % 2 === 0 && lastBigCount !== ply) {
      lastBigCount = ply; bigCountSlam(pl / 2);
    }
    if (!setupMode && viewIndex === null && !gameOver && !PYRE_LIT && pl > 0 && pl <= 10 && lastCueWarn !== ply) {
      lastCueWarn = ply; cueSound("warn", 1 - (pl - 1) / 10);
      if (pl === 10) { setTimeout(function () { say("pyre_warn", true); }, 50); }
    }
    if (tt && status && status.indexOf("to move") >= 0 && status.indexOf("cornered") < 0) {
      status = (!vsComputer || turn === "w") ? "You're cornered!" : "Empress cornered!";
    }
    if (status !== undefined && statusEl.textContent !== status) {
      statusEl.textContent = status;
    }
    if (hint !== undefined && hintEl.textContent !== hint) {
      hintEl.textContent = hint;
    }
    renderBars();
    renderOver();
    renderArcs();
    renderWards();
    renderGaze();
    renderForesightBtn(); renderRaiseBtn();
    if (setupMode) { lastMovesEl.textContent = ""; } else { renderLog(); }
    renderChoice();
    var markers = {}, badges = {};
    if (selected && leapTargets.length) {
      leapTargets.forEach(function (x) { markers[x.r + "," + x.c] = "leapmark"; });
    }
    var shown = selectedMoves.length ? selectedMoves : peekMoves;
    /* A Templar who has used his Recall: a grey, still ring on his Empress. */
    if (selected && !setupMode) {
      var sp = board[selected.r] && board[selected.r][selected.c];
      var sq0 = sp && sp.type === "highguard" && sp.recalled ? queenPos(board, sp.color) : null;
      if (sq0 && Math.max(Math.abs(sq0.r - selected.r), Math.abs(sq0.c - selected.c)) > 1) { markers[sq0.r + "," + sq0.c] = "ring recallMark used"; }
    }
    var peekTag = selectedMoves.length ? "" : " peek";
    shown.forEach(function (m) {
      var key, marker;
      if (m.kind === "move") { key = m.toR + "," + m.toC; marker = "dot"; }
      else if (m.kind === "shoot") { key = m.targetR + "," + m.targetC; marker = m.friendly ? "ring nudge" : "ring shoot" + (m.fire ? " spyreFire" : ""); }
      else if (m.kind === "push") { key = m.toR + "," + m.toC; marker = "ring"; }
      else if (m.kind === "pull") { key = m.targetR + "," + m.targetC; marker = "ring pull"; }
      else if (m.kind === "draw") { key = m.targetR + "," + m.targetC; marker = "ring draw"; }
      else if (m.kind === "cleanse") { key = m.targetR + "," + m.targetC; marker = "ring cleanse"; }
      else if (m.kind === "swap") { key = m.toR + "," + m.toC; marker = m.recall ? "ring recallMark" : "ring swap"; }
      /* The sacrifice is a pull over the cliff: same dashed ring. */
      else if (m.kind === "sacrifice") { key = m.targetR + "," + m.targetC; marker = "ring pull"; }
      else { return; }
      /* A Gargoyle beside its own Wall can both pull it (dashed) and
         push it (solid) on the same square: show a double ring. */
      /* Pieces you can act on: one plain ring, plus badges with the same
         icons as the pop-up buttons, so you see exactly what each does. */
      var bic = m.kind === "push" ? "shove" : m.kind === "pull" ? "pull" : m.kind === "sacrifice" ? "sacrifice" :
        m.kind === "shoot" ? "shoot" : (m.kind === "swap" && !m.recall) ? "swap" : null;
      if (bic) {
        marker = "ring tgt";
        var rot = 0;
        if (bic === "shove" || bic === "pull") {
          var bvr = bic === "shove" ? m.dirR : m.fromR - m.targetR, bvc = bic === "shove" ? m.dirC : m.fromC - m.targetC;
          rot = Math.round(Math.atan2(bvr, bvc) * 180 / Math.PI + (bic === "shove" ? 90 : -90) + (boardEl.classList.contains("flipped") ? 180 : 0));
        }
        var bl = badges[key] = badges[key] || [];
        if (!bl.some(function (x) { return x.ic === bic; })) { bl.push({ ic: bic, rot: rot }); }
      }
      marker += peekTag;
      if (markers[key] && markers[key] !== marker && markers[key].indexOf("recallMark") < 0) { markers[key] = (bic ? "ring tgt" : "ring both") + peekTag; }
      else { markers[key] = marker; }
    });
    /* The last move gets a bold gold frame on its squares (under the pieces). */
    var lastHot = !setupMode; /* bold gold last-move frame all game */
    /* Bold frame where the action ended, faint yellow where it started.
       A shot frames the piece it hit, where it was knocked to. */
    var lmHot = {}, lmFrom = {};
    if (lastMove) {
      lmFrom[lastMove.fromR + "," + lastMove.fromC] = 1;
      if (lastMove.kind === "shoot" && lastMove.targetR != null) {
        var kr = lastMove.targetR + (lastMove.dist === 0 ? 0 : lastMove.dirR), kc = lastMove.targetC + (lastMove.dist === 0 ? 0 : lastMove.dirC);
        if (kr !== lastMove.targetR || kc !== lastMove.targetC) { lmFrom[lastMove.targetR + "," + lastMove.targetC] = 1; }
        if (kr >= 0 && kr < 9 && kc >= 0 && kc < 9) { lmHot[kr + "," + kc] = 1; }
      } else { lmHot[lastMove.toR + "," + lastMove.toC] = 1; delete lmFrom[lastMove.toR + "," + lastMove.toC]; }
    }
    for (var r = 0; r < 9; r++) {
      for (var c = 0; c < 9; c++) {
        var p = board[r][c];
        var els = squareEls[r][c], st = squareState[r][c];
        /* The current outer ring is striped: it is the next to fall. */
        /* Also the next ring's corners (b2, b8, h2, h8 at the first collapse):
           they become open drops when the edge falls. */
        var onRing = Math.min(r, 8 - r, c, 8 - c) === RING ||
          ((r === RING + 1 || r === 7 - RING) && (c === RING + 1 || c === 7 - RING));
        var gone = !inside(r, c) || (RING > 0 && isCorner(r, c)) || (PYRE_LIT && r === 4 && c === 4) || isHole(r, c);
        var cls = "sq" + (gone ? " gone" + (r === 4 && c === 4 ? " pyre" : "") : isCorner(r, c) ? " corner" :
            (r === 4 && c === 4 && !PYRE_LIT && !setupMode && PYRE_AT - ply > 0 && PYRE_AT - ply <= 10) ? crackCls(PYRE_AT - ply, r, c) :
            (RING < MAX_RING && onRing && !setupMode && crumbleLeft(ply) <= 10 ? crackCls(crumbleLeft(ply), r, c) : "")) +
          ((r + c) % 2 ? " dk" : "") +
          (selected && selected.r === r && selected.c === c ? " selected" : "") +
          (p && p.type !== "queen" && !setupMode && haunted(board, r, c, p.color) ? " stoneTile" : "") +
          (false ? " ward" + (function () { /* outline only the outside edge of the plus */
            var wcol = wardSet[r + "," + c], fl = boardEl.classList.contains("flipped"), o = "";
            var sides = [[-1, 0, fl ? "wB" : "wT"], [1, 0, fl ? "wT" : "wB"], [0, -1, fl ? "wR" : "wL"], [0, 1, fl ? "wL" : "wR"]];
            sides.forEach(function (sd) { if (wardSet[(r + sd[0]) + "," + (c + sd[1])] !== wcol) { o += " " + sd[2]; } });
            return o; })() : "") +
          (peek && peek.r === r && peek.c === c ? " peeked" : "") +
          (tt && tt.r === r && tt.c === c ? " teeter" : "") +
          (PYRE_LIT && Date.now() >= pyreRevealAt && !setupMode ? " ld" + Math.max(Math.abs(r - 4), Math.abs(c - 4)) : "") +
          (SHOVE_BAN && SHOVE_BAN.board === board && viewIndex === null && SHOVE_BAN.tr === r && SHOVE_BAN.tc === c ? " shoveSafe" : "") +
          (lmHot[r + "," + c] ? (lastHot ? " last lastHot" : " last") : lmFrom[r + "," + c] ? (lastHot ? " lastFrom" : " last") : "");
        if (st.cls !== cls) { st.cls = cls; els.btn.className = cls; }
        var isHaunted = p && p.type !== "queen" && haunted(board, r, c, p.color);
        /* Dec 21: the danger wobble is off. Bobby: spotting the threat yourself is the point. */
        var DANGER_HINT = false;
        var inDanger = !!(DANGER_HINT && p && dangerSet[r + "," + c] && p.type !== "queen");
        var isCorneredQ = !!(p && p.type === "queen" && tt && tt.r === r && tt.c === c);
        /* Warded: the Neverbourne is beside it but its Mage stops the petrify. */
        var isWarded = !!(p && !isHaunted && p.type !== "queen" && p.type !== "mage" && p.type !== "wraith" && mageWard(board, r, c) && haunted0(board, r, c));
        var pieceKey = p ? p.color + ":" + p.type + (p.pinned ? ":pin" : "") + (isHaunted ? ":haunt" : "") + (isWarded ? ":ward" : "") + (p.recalled ? ":rc" : "") + (p.stomped ? ":st" : "") +
          (inDanger ? ":danger" : "") + (isCorneredQ ? ":cornered" : "") : "";
        if (st.piece !== pieceKey) {
          var wasHaunted = !!st.piece && st.piece.indexOf(":haunt") >= 0;
          st.piece = pieceKey;
          els.btn.setAttribute("aria-label",
            p ? colorName(p.color) + " " + NAME[p.type] :
              (isCorner(r, c) ? "blocked corner" : "empty"));
          if (p) {
            st.pop = st.pop === 1 ? 2 : 1;
            els.piece.style.setProperty("--idle", (-((r * 7 + c * 3) % 11) * 0.41).toFixed(2) + "s");
            els.piece.className = "piece " + p.color + " " + p.type + (isHaunted ? " haunted" : "") +
              (rcLand && rcLand.r === r && rcLand.c === c && Date.now() < rcLand.until ? " " + (rcLand.cls || "rcDown") : "") +
              (inDanger ? " danger" : "") + (isCorneredQ ? " cornered" : "") +
              " pop" + st.pop + (p.pinned ? " pinned" : "") + (p.recalled ? " recalled" : "") + (p.stomped ? " stomped" : "") + (isWarded ? " warded" : "");
            /* A fresh pin shows when the arrow actually reaches the piece. */
            var pd = 0;
            if (p.pinned && lastMove && lastMove.kind === "shoot" && viewIndex === null) { /* arrow flight time */
              pd = 160 + Math.max(Math.abs(lastMove.targetR - lastMove.fromR), Math.abs(lastMove.targetC - lastMove.fromC)) * 55 + 240;
            }
            els.piece.style.setProperty("--pin-delay", pd + "ms");
            /* Perfect Pitch (Dec 24): a red pillar comes down and holds the
               pinned piece just off the floor while it strains to move. */
            pinBeam(els.btn, p.pinned ? { r: r, delay: pd } : null);
            /* Petrified: a stone copy over the lower half; the top half keeps its colors. */
            els.piece.innerHTML = pieceSvg(p.type) + (isHaunted ? pieceSvg(p.type).replace('<svg ', '<svg class="stoneHalf" ') : "");
            /* After a shot, turning to stone (or back) waits until the arrow
               lands, so the change lines up with the hit. */
            if (wasHaunted !== !!isHaunted && lastMove && lastMove.kind === "shoot" && viewIndex === null) {
              var sd = 160 + Math.max(Math.abs(lastMove.targetR - lastMove.fromR), Math.abs(lastMove.targetC - lastMove.fromC)) * 55 + 240;
              els.piece.classList.toggle("haunted", wasHaunted);
              (function (pe, key, stRef, want) {
                setTimeout(function () { if (stRef.piece === key) { pe.classList.toggle("haunted", want); } }, sd);
              })(els.piece, pieceKey, st, !!isHaunted);
            }
          } else {
            pinBeam(els.btn, null);
            els.piece.className = "";
            els.piece.innerHTML = "";
          }
        }
        var marker = markers[r + "," + c] || "", bd = []; /* no badges: soft ring, menu only when there is a choice */
        var mkey = marker + "|" + bd.map(function (x) { return x.ic + x.rot; }).join(",");
        if (st.marker !== mkey) {
          st.marker = mkey;
          els.marker.className = marker;
          els.marker.innerHTML = bd.map(function (x, i) {
            return '<span class="bdg b' + i + '"><span style="transform: rotate(' + x.rot + 'deg)">' + ACT_ICON[x.ic] + "</span></span>";
          }).join("");
        }
      }
    }
    updateSetupText();
  }

  /* A cornered Empress may also choose to leap: off the edge, into a
     corner gap, or into the pyre. It ends the game, so it asks twice. */
  var leapTargets = [], leapArm = null;
  function findLeaps(r, c) {
    var out = [];
    for (var i = 0; i < ALL_DIRS.length; i++) {
      var tr = r + ALL_DIRS[i][0], tc = c + ALL_DIRS[i][1];
      if (tr >= 0 && tr < 9 && tc >= 0 && tc < 9 && drop(tr, tc)) { out.push({ r: tr, c: tc }); }
    }
    if (edgeDist(r, c) === 0) { out.push({ r: r, c: c, self: true }); }
    return out;
  }
  function doLeap(t) {
    var q = selected, queen = board[q.r][q.c];
    var pyre = PYRE_LIT && t.r === 4 && t.c === 4;
    var dr = t.self ? (q.r === RING ? -1 : q.r === 8 - RING ? 1 : 0) : t.r - q.r;
    var dc = t.self ? (q.c === RING ? -1 : q.c === 8 - RING ? 1 : 0) : t.c - q.c;
    goLive(); tickClock();
    undoStack.push({ board: cloneBoard(board), turn: turn, ply: ply, ring: RING,
                   log: moveLog.length, lastMove: lastMove, seen: Object.assign({}, seen) });
    var fx = { slides: [], falls: [{ r: q.r, c: q.c, p: queen, dr: dr, dc: dc, delay: 0, burn: pyre }], arrow: null };
    setTimeout(function () { playFx(fx); }, 0);
    board = cloneBoard(board); board[q.r][q.c] = null;
    moveLog.push("Q" + "abcdefghi"[q.c] + (9 - q.r) + (pyre ? " into the Spyre#" : " leapt#"));
    selected = null; selectedMoves = []; leapTargets = []; leapArm = null;
    gameOver = true;
    if (soundOn) { var S = sfxCtx(); if (S) { if (!pyre) { fall(S, S.ctx.currentTime + 0.05); } endTheme(S, S.ctx.currentTime + (pyre ? 1.8 : 1.2)); } }
    var winner = opponent(turn);
    setTimeout(function () { say(pyre ? "leap_fire" : "leap_death", true); }, 300);
    coDelayNext = reduceMotion ? 0 : 450; queenCallout(queen, "leap"); coDelayNext = 0;
    render(pyre ? "You've chosen the Spyre" : "You've chosen to fall",
      sideWins(winner) + ". " + colorName(turn) + "'s Empress " + (pyre ? "walked into the Spyre." : "leapt from the tower.") +
      " Tap restart to play again.");
  }
  function select(r, c, extraHint) {
    whyTap = null;
    selected = { r: r, c: c };
    leapArm = null;
    leapTargets = board[r][c] && board[r][c].type === "queen" && isCornered(board, turn) ? findLeaps(r, c) : [];
    pendingChoice = null;
    selectedMoves = playableMoves(board, turn, seen).filter(function (m) {
      return m.fromR === r && m.fromC === c;
    });
    var p = board[r][c];
    var kinds = {};
    selectedMoves.forEach(function (m) { kinds[m.kind] = true; });
    var notes = [];
    if (kinds.move) { notes.push("dot = move"); }
    if (kinds.shoot) { notes.push("ring with dot = shoot, push 1"); }
    if (kinds.push) { notes.push("ring = push"); }
    if (kinds.pull) { notes.push("dashed ring = pull"); }
    if (kinds.swap) { notes.push("dotted square = swap"); }

    var dualSame = selectedMoves.some(function (m) {
      var ar = m.kind === "pull" ? m.targetR : m.toR;
      var ac = m.kind === "pull" ? m.targetC : m.toC;
      return (m.kind === "pull" || m.kind === "swap") &&
        selectedMoves.some(function (n) {
          return n.kind === "push" && n.toR === ar && n.toC === ac;
        });
    });
    if (dualSame) { notes.push("double ring = two options"); }
    render(colorName(turn) + " to move",
      (p.pinned && p.type === "queen" ? "Pinned! An arrow nailed your Empress: no Recall, swap, shove or pull on her this turn." :
       p.pinned ? "Pinned! Your " + NAME[p.type] + " was hit by an arrow and can't move this turn." :
       haunted(board, r, c, p.color) ? "Petrified! Your " + NAME[p.type] + " is frozen in fear, turned to stone by the enemy Neverbourne beside it. It's free when the Neverbourne leaves or gets shot." :
       pieceLabel(p) + (selectedMoves.length ? "" : ": no moves") + recallNote(p)) +
      (extraHint ? " " + extraHint : ""));
  }

  /* Why a Templar has no Recall right now. */
  function recallNote(p) {
    if (!p || p.type !== "highguard") { return ""; }
    var q = queenPos(board, p.color);
    if (p.recalled) { return ". Recall used: he already brought her back once."; }
    if (q && board[q.r][q.c].pinned) { return ". No Recall this turn: your Empress is pinned by an arrow."; }
    return "";
  }

  /* ---- No one left to fight for her ----
     Only Vanguards, Broths, Templars, Gargoyles and Birdsong can move an
     enemy Empress. When an army has none left, the game stops and its
     Empress walks, square by square, to the Spyre and steps in. */
  var KILLERS = { infantry: 1, brute: 1, highguard: 1, gargoyle: 1, archer: 1 };
  var forceSpyre = false, partedPieces = [];
  function hasKiller(b, color) {
    for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) { var p = b[r][c]; if (p && p.color === color && KILLERS[p.type]) { return true; } } }
    return false;
  }
  function hungryDraw() {
    gameOver = true; moveSeq++; countGame(null);
    callout("crumble", "The Spyre goes hungry...", "Neither army has anything left that can strike.");
    render("Neither side prevails", "Neither army can reach the other's Empress. The game is a draw. Tap restart to play again.");
    overSince = Date.now(); setTimeout(renderOver, OVER_WAIT + 30);
  }
  function lastWalk(loser) {
    var winner = opponent(loser), qp = queenPos(board, loser);
    gameOver = true; moveSeq++; countGame(winner); holdOver = true;
    if (!qp) { holdOver = false; return; }
    var q = board[qp.r][qp.c], seqAt = moveSeq;
    callout("queen", "There is nowhere else to go...", pName(q) + " stands alone.");
    render("There is nowhere else to go...", pName(q) + "'s army is gone. She walks to the Spyre.");
    /* The words, then a held silence: everything stills before she moves. */
    stopIntro(); if (audio && audio.on) { setMusic(false); musicWanted = true; musicResume = true; }
    boardEl.classList.add("hush");
    var startAt = 4800;
    if (!PYRE_LIT) {
      /* No Spyre yet: it wakes for her, out of the silence. */
      forceSpyre = true; PYRE_LIT = true; pyreRevealAt = Date.now() + 4300;
      setTimeout(function () { if (moveSeq === seqAt) { igniteFx(); } }, 4300);
      startAt = 6600;
    }
    /* Her path: one square at a time toward the heart of the tower. */
    var path = [], r = qp.r, c = qp.c;
    while (Math.max(Math.abs(r - 4), Math.abs(c - 4)) > 1) { r += Math.sign(4 - r); c += Math.sign(4 - c); path.push({ r: r, c: c }); }
    setTimeout(function () {
      if (moveSeq !== seqAt) { return; }
      var S = boardEl.clientWidth / 9;
      board = cloneBoard(board); board[qp.r][qp.c] = null; render(statusEl.textContent, hintEl.textContent);
      var g = document.createElement("div");
      g.className = "fxGhost walkQueen";
      g.style.left = (qp.c * S) + "px"; g.style.top = (qp.r * S) + "px"; g.style.width = g.style.height = S + "px";
      g.innerHTML = '<i class="floatShadow"></i><span class="floater"><span class="piece ' + q.color + ' queen">' + pieceSvg("queen") + "</span></span>";
      boardEl.appendChild(g);
      callout("spyre", "The Spyre beckons...", "");
      /* She rises off the stones and drifts to the Spyre in one slow glide. */
      var last = path.length ? path[path.length - 1] : qp;
      var frames = [{ transform: "translate(0,0)" }].concat(path.map(function (t) {
        return { transform: "translate(" + ((t.c - qp.c) * S) + "px," + ((t.r - qp.r) * S) + "px)" };
      }));
      var dur = 900 + path.length * 1000;
      if (soundOn) { var Sx = sfxCtx(); if (Sx) { var t0 = Sx.ctx.currentTime + 0.1;
        hiss(Sx, t0, dur / 1000, "bandpass", 300, 1400, 4, 0.12, 0.6, 0.9);
        tone(Sx, t0, "sine", 110, 165, dur / 1000, 0.08, 1, 0.5, 0.9); } }
      setTimeout(function () {
        if (moveSeq !== seqAt) { g.remove(); return; }
        g.classList.add("aloft");
        var an = g.animate ? g.animate(frames, { duration: dur, easing: "ease-in-out", fill: "forwards" }) : null;
        /* Anything standing in her way is moved aside, one whole square,
           onto an empty square beside her path, before she arrives. */
        var onPath = {}, taken = {};
        path.forEach(function (t) { onPath[t.r + "," + t.c] = true; });
        function freeSq(r, c) {
          return r >= 0 && r < 9 && c >= 0 && c < 9 && !drop(r, c) && !(r === 4 && c === 4) &&
            !board[r][c] && !onPath[r + "," + c] && !taken[r + "," + c] && !(r === qp.r && c === qp.c);
        }
        path.forEach(function (t, k) {
          if (!board[t.r][t.c]) { return; }
          var dr = Math.sign(t.r - qp.r), dc = Math.sign(t.c - qp.c);
          var cands = [[-dc, dr], [dc, -dr], [dr, 0], [0, dc], [0, dr], [dc, 0], [-dr, 0], [0, -dc], [1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];
          var to = null;
          for (var n = 0; n < cands.length && !to; n++) {
            var nr = t.r + cands[n][0], nc = t.c + cands[n][1];
            if ((cands[n][0] || cands[n][1]) && freeSq(nr, nc)) { to = { r: nr, c: nc }; }
          }
          if (!to) { return; }
          taken[to.r + "," + to.c] = true;
          var at = Math.max(0, (k + 1) / (path.length + 1) * dur - 1100);
          setTimeout(function () {
            if (moveSeq !== seqAt) { return; }
            var el = squareEls[t.r][t.c].piece, sqEl = squareEls[t.r][t.c].btn;
            sqEl.style.zIndex = 6;
            el.style.transition = "transform 1.2s cubic-bezier(.3,0,.25,1)";
            el.style.transform = "translate(" + ((to.c - t.c) * 100) + "%," + ((to.r - t.r) * 100) + "%)";
            if (soundOn) { var Sp = sfxCtx(); if (Sp) { hiss(Sp, Sp.ctx.currentTime + 0.05, 1.1, "lowpass", 400, 120, 0.8, 0.25, 0.4, 0.5); } }
            setTimeout(function () {
              if (moveSeq !== seqAt) { return; }
              el.style.transition = "none"; el.style.transform = ""; sqEl.style.zIndex = "";
              board = cloneBoard(board); board[to.r][to.c] = board[t.r][t.c]; board[t.r][t.c] = null;
              render(statusEl.textContent, hintEl.textContent);
              setTimeout(function () { el.style.transition = ""; }, 50);
            }, 1250);
          }, at);
        });
        setTimeout(function () {
          if (moveSeq !== seqAt) { g.remove(); return; }
          g.remove(); boardEl.classList.remove("hush");
          burnFx({ r: last.r, c: last.c, p: q, delay: 0, burn: true }, S);
          setTimeout(function () {
            if (moveSeq !== seqAt) { return; }
            moveLog.push("Q" + "abcdefghi"[qp.c] + (9 - qp.r) + " into the Spyre#");
            if (soundOn) { var Sz = sfxCtx(); if (Sz) { endTheme(Sz, Sz.ctx.currentTime + 1.4); } }
            queenCallout(q, "burn"); holdOver = false;
            overSince = Date.now(); setTimeout(renderOver, OVER_WAIT + 30);
            render(sideWins(winner), pName(q) + " had nowhere else to go, and gave herself to the Spyre. Tap restart to play again.");
          }, 900);
        }, dur + 700);
      }, 700);
    }, startAt);
  }
  var lastPush = null;
  /* A pinned piece knocked back leaves a fading red light trail of its
     own silhouette along the path. */
  function pinTrail(piece, m) {
    var flight = 160 + Math.max(Math.abs(m.targetR - m.fromR), Math.abs(m.targetC - m.fromC)) * 55;
    setTimeout(function () {
      [0, 0.35, 0.7].forEach(function (t, i) {
        var g = document.createElement("div");
        g.className = "pinTrail";
        g.style.left = ((m.targetC + m.dirC * t) * 100 / 9) + "%";
        g.style.top = ((m.targetR + m.dirR * t) * 100 / 9) + "%";
        g.style.setProperty("--o", (0.35 + i * 0.2).toFixed(2));
        g.style.animationDelay = (i * 40) + "ms";
        g.innerHTML = '<span class="piece ' + piece.color + " " + piece.type + '">' + pieceSvg(piece.type) + "</span>";
        boardEl.appendChild(g);
        setTimeout(function () { g.remove(); }, 900);
      });
    }, flight);
  }
  function doMove(move) {
    goLive();
    tickClock();
    if (gameOver) { return; }
    if (online && online.ready && !online.applyingRemote) {
      if (turn !== online.myColor) { return; }
      onlineSend({ t: "move", i: moveIndex(move), ply: ply });
    }
    var moverType = board[move.fromR][move.fromC].type, moverPiece = board[move.fromR][move.fromC];
    var stonesBefore = stoneSet(board);
    if (move.kind === "shoot" && !move.friendly && !move.blocked && move.dist !== 0 && !reduceMotion && board[move.targetR] && board[move.targetR][move.targetC]) {
      pinTrail(board[move.targetR][move.targetC], move);
    }
    /* Heavy Shove (Dec 23): a Broth shoving a row of 2 that includes an enemy */
    move.heavy = moverType === "brute" && move.kind === "push" && !!move.line && move.line.length === 2 &&
      move.line.some(function (d) { return d.color !== moverPiece.color; });
    var fx = planFx(move, board);
    setTimeout(function () { playFx(fx); }, 0);
    FORESIGHT_BAN = null;
    undoStack.push({ board: cloneBoard(board), turn: turn, ply: ply, ring: RING,
                   log: moveLog.length,
                   lastMove: lastMove, seen: Object.assign({}, seen), army: armySnap(), shoveBan: SHOVE_BAN, lastPush: lastPush, score: { w: score.w, b: score.b }, gstats: JSON.stringify(gstats) });
    moveSeq++;
    var result = applyMove(board, move);
    var moveFallen = result.fallen;
    board = result.board;
    lastMove = move;
    selected = null;
    selectedMoves = [];
    peek = null; peekMoves = [];
    pendingChoice = null;
    ply++;
    moveLog.push(notate(move, moverType, result.fallen));
    var crumbleNote = "", cr = null;
    if (ply % CRUMBLE_EVERY === 0 && RING < MAX_RING && !winnerOf(board)) {
      RING++;
      for (var cr0 = 0; cr0 < 9; cr0++) {
        for (var cc0 = 0; cc0 < 9; cc0++) {
          if (board[cr0][cc0] && (!inside(cr0, cc0) || isCorner(cr0, cc0))) {
            fx.falls.push({ r: cr0, c: cc0, p: board[cr0][cc0], dr: 0, dc: 0, delay: 350 + TRAIL_MS,
              burn: false });
          }
        }
      }
      RING--; var oldTiles = tilesNow(); RING++;
      startEndClock(TRAIL_MS + 1900);
      cr = crumble(board);
      board = cr.board;
      collapseFx(oldTiles);
      seen = {}; /* a new, smaller board: old positions can't recur */
      crumbleNote = "Edge crumbled" + (cr.fallen.length
        ? ", " + cr.fallen.length + " fell. " : ". ");
      if (cr.fallen.length && !result.fallen) { result.fallen = cr.fallen[0]; }
      moveLog[moveLog.length - 1] += " (edge falls" +
        (cr.fallen.length ? ", " + cr.fallen.length + "+" : "") +
        (cr.fallen.some(function (f) { return f.type === "queen"; }) ? "#" : "") + ")";
      var qw = cr.fallen.some(function (f) { return f.type === "queen" && f.color === "w"; });
      var qb = cr.fallen.some(function (f) { return f.type === "queen" && f.color === "b"; });
      if (qw && qb) {
        /* Both fell together: a draw. */
        gameOver = true;
        recordFalls(moverPiece, move, moveFallen, false, cr.fallen); countGame(null);
        coDelayNext = fxDelay(fx); setTimeout(function () { coDelayNext = 0; }, 0);
        callout("queen", "Ruin!", "The tower takes them both. A draw.");
        playSound(move, true, true, true, moverType);
        render("Draw",
          "Both Empresses fell with the edge. Neither side wins. Tap restart to play again.");
        return;
      }
    }
    /* Move 30: the pyre lights. A piece standing in the center burns. */
    var pyreNote = "";
    if (ply >= PYRE_AT && !winnerOf(board)) {
      if (!PYRE_LIT || ply === PYRE_AT) { seen = {}; pyreNote = "The Spyre ignites. "; }
      PYRE_LIT = true;
      /* Nothing survives in the Spyre: whatever stands there dissolves. */
      if (board[4][4]) {
        var inSpyre = board[4][4];
        fx.falls.push({ r: 4, c: 4, p: inSpyre, dr: 0, dc: 0, delay: ply === PYRE_AT ? TRAIL_MS + 1900 : 350, burn: true });
        board = cloneBoard(board); board[4][4] = null;
        moveLog[moveLog.length - 1] += " (Spyre)";
        if (!moveFallen) { moveFallen = inSpyre; }
      }
    }
    /* Push-back rule bookkeeping. */
    var pushNow = null, banNow = null;
    if (move.kind === "push" && move.line && move.line.length) {
      pushNow = { color: moverPiece.color, at: { r: move.toR, c: move.toC },
        pushed: move.line.map(function (d) { return { r: d.r + move.dirR, c: d.c + move.dirC }; }) };
      if (lastPush && lastPush.color !== moverPiece.color &&
          lastPush.pushed.some(function (q) { return q.r === move.fromR && q.c === move.fromC; }) &&
          move.line.some(function (d) { return d.r === lastPush.at.r && d.c === lastPush.at.c; })) {
        var ar = lastPush.at.r + move.dirR, ac = lastPush.at.c + move.dirC;
        if (!drop(ar, ac) && board[ar][ac] && board[move.toR][move.toC]) {
          banNow = { board: board, fromR: ar, fromC: ac, tr: move.toR, tc: move.toC };
        }
      }
    }
    lastPush = banNow ? null : pushNow;
    SHOVE_BAN = banNow;
    var burnedOne = moveFallen && fx.falls.some(function (f) { return f.burn && f.p === moveFallen; });
    recordFalls(moverPiece, move, moveFallen, burnedOne, cr ? cr.fallen : null);
    scoreMove(move, moverPiece, moveFallen, burnedOne, stonesBefore, fxDelay(fx));
    tally(move, moverPiece, moveFallen, burnedOne, stonesBefore, cr ? cr.fallen : null);
    coDelayNext = fxDelay(fx);
    moveCallout(move, moverPiece, moveFallen, burnedOne, stonesBefore, cr ? cr.fallen : null);
    if (!winnerOf(board)) { tideCheck(); }
    coDelayNext = 0;
    var winner = winnerOf(board);
    if (winner) { countGame(winner); }
    var nextTurn = opponent(turn), nextKey = boardKey(board, nextTurn);
    var seenNext = Object.assign({}, seen);
    seenNext[nextKey] = (seenNext[nextKey] || 0) + 1;
    (function () {
      var human = vsComputer ? "w" : null, bot = vsComputer ? botName : null;
      var burnedAny = fx.falls.some(function (f) { return f.burn; });
      if (winner) {
        var youWon = !vsComputer || winner === "w";
        if (vsComputer) { say(youWon ? "bot_lose" : "bot_win", true, bot); }
        else { say("win", true); }
        return;
      }
      if (pyreNote) { say("pyre_lit", true); return; }
      if (crumbleNote) { say("collapse", true); return; }
      if (move.kind === "sacrifice") { say("cliff", true); return; }
      if (burnedAny) { say("burn", true); return; }
      if (result.fallen) {
        var lost = result.fallen.color;
        if (vsComputer && Math.random() < 0.6) { say(lost === human ? "bot_gloat" : "bot_hurt", true, bot); }
        else { say("fall", true); }
        return;
      }
      if (move.kind === "shoot" && !move.friendly) { say("pin"); }
      else if (move.charge) { say("charge"); }
      else if (move.kind === "swap") { say("swap"); }
      else if (move.jump) { say("jump"); }
      else if (move.kind === "push" && move.line && move.line.length >= 2) { say("shove"); }
    })();
    playSound(move, result.fallen, !!winner ||
      !playableMoves(board, nextTurn, seenNext).length, !!crumbleNote, moverType);
    if (winner) {
      gameOver = true;
      var burned = fx.falls.some(function (f) { return f.burn && f.p && f.p.type === "queen"; });
      if (burned) {
        render("Into the Spyre!", sideWins(winner) + ". " + pName(moveFallen || { type: "queen", color: opponent(winner) }) +
          " was cast into the Spyre." + (moverPiece && move.kind !== "sacrifice" ? " " + pName(moverPiece) + " threw her in." : "") + " Tap restart to play again.");
      } else {
        render(sideWins(winner),
          (crumbleNote ? pName({ type: "queen", color: opponent(winner), id: queenId() }) + " fell with the edge." :
           fallText(moverPiece, move, moveFallen, false).trim()) + " Tap restart to play again.");
      }
      return;
    }
    turn = opponent(turn);
    var key = boardKey(board, turn);
    seen[key] = (seen[key] || 0) + 1;
    /* An army with nothing left that can strike an Empress is finished. */
    var wK = hasKiller(board, "w"), bK = hasKiller(board, "b");
    if (!wK || !bK) {
      if (!wK && !bK) { hungryDraw(); } else { lastWalk(!wK ? "w" : "b"); }
      return;
    }
    if (!playableMoves(board, turn, seen).length) {
      /* Trapped: Cornered!, two frozen seconds, then she leaps. */
      gameOver = true; countGame(opponent(turn));
      var loser = turn, qp = queenPos(board, turn), qPiece = qp ? board[qp.r][qp.c] : { type: "queen", color: turn };
      callout("queen", "Cornered!", pName(qPiece) + " has nowhere left to go.", !hitsMe({ color: loser }));
      render("Cornered!", pName(qPiece) + " has no move left...");
      var seqAt = moveSeq;
      setTimeout(function () {
        if (moveSeq !== seqAt || !qp || !board[qp.r][qp.c]) { return; }
        var lt = findLeaps(qp.r, qp.c)[0];
        var dr = 0, dc = 0;
        if (lt) {
          dr = lt.self ? (qp.r === RING ? -1 : qp.r === 8 - RING ? 1 : 0) : lt.r - qp.r;
          dc = lt.self ? (qp.c === RING ? -1 : qp.c === 8 - RING ? 1 : 0) : lt.c - qp.c;
        }
        var pyre = !!(lt && PYRE_LIT && lt.r === 4 && lt.c === 4);
        playFx({ slides: [], falls: [{ r: qp.r, c: qp.c, p: qPiece, dr: dr, dc: dc, delay: 0, burn: pyre }], arrow: null });
        board = cloneBoard(board); board[qp.r][qp.c] = null;
        if (soundOn) { var S = sfxCtx(); if (S) { if (!pyre) { fall(S, S.ctx.currentTime + 0.05); } endTheme(S, S.ctx.currentTime + 1.1); } }
        coDelayNext = reduceMotion ? 0 : 500; queenCallout(qPiece, "leap"); coDelayNext = 0;
        overSince = Date.now(); setTimeout(renderOver, OVER_WAIT + 30);
        render(sideWins(opponent(loser)),
          pName(qPiece) + " was trapped with no move left, and leapt from the tower. Tap restart to play again.");
      }, 2000);
      return;
    }
    var fell = crumbleNote ? "" : fallText(moverPiece, move, moveFallen, burnedOne);
    /* (the countdown in the corner shows the moves left to the collapse) */
    render(colorName(turn) + " to move", stuckNote(turn) + crumbleNote +
      (botTurnNow() ? "Computer is thinking." : remoteTurnNow() ? "Waiting for " + passNames[turn] + "..." :
        "Tap a " + colorName(turn) + " piece.") + fell);
    /* Endgame clock: +3 seconds for every move made. */
    if (endClock && ply > CRUMBLE_EVERY && !gameOver && Date.now() >= clockHoldUntil) { clocks[opponent(turn)] += END_CLOCK_INC; }
    clockLast = Date.now();
    hopeCheck();
    scheduleBot();
  }
  /* The bot's search blocks the page, so start it only after the last
     move's animation (arrow flight, slides, falls) has played. On phones
     the search froze the arrow mid-air. Its total pause is unchanged. */
  function animWait() {
    var m = lastMove;
    if (m && m.kind === "raise") { return RAISE_MS + 300; }
    if (m && m.heavy) { return HEAVY_HIT + 650; } /* let the Heavy Shove land before the reply */
    if (m && m.recall) { return RECALL_MS + 300; }
    if (m && m.kind === "shoot" && m.targetR != null) {
      return 160 + Math.max(Math.abs(m.targetR - m.fromR), Math.abs(m.targetC - m.fromC)) * 55 + 450;
    }
    return 500;
  }
  /* The computer thinks in a background worker (js/botworker.js), so the
     board, animations and clock never freeze while it searches. If workers
     aren't available, it falls back to thinking right here. */
  var BOT_VER = (function () { try { var m = (document.currentScript || {}).src.match(/\?.*$/); return m ? m[0] : ""; } catch (e) { return ""; } })();
  var botWorker = null, botReq = 0, botCbs = {};
  /* Easy plays with the brain from before Bobby's trainer (it lost 201-74 to
     Round 1): real game sense, just less refined. No play style. */
  var EASY_W = [263.53, 381.76, 313.86, 0.0, -126.27, 290.14, -24.75, -17.29, -97.2, 123.45, -68.11, -471.44, 34.49, 89.24, 352.03, 192.3, 164.28, 146.33, 0.19, 1.6, -1.97, 118.58, 194.97, -94.03, 20.46, -197.43, 450.08, 527.83, -80.06, -13.08, -65.59, 82.27, 161.98, 45.76, 0, 0];
  function botBrain() { return botDiff === "easy" && !watchMode ? EASY_W : EVAL_W; }
  function botThinkHere(depth, win, ext) {
    var keep = SEARCH_EXT, keepW = EVAL_W; SEARCH_EXT = ext; EVAL_W = botBrain();
    var m = null; try { m = simPickMove(board, turn, seen, depth, win, Math.random); } finally { SEARCH_EXT = keep; EVAL_W = keepW; }
    return m;
  }
  function botThink(depth, win, ext, cb) {
    if (botWorker === null) {
      try {
        botWorker = new Worker("js/botworker.js" + BOT_VER);
        botWorker.onmessage = function (e) { var f = botCbs[e.data.id]; delete botCbs[e.data.id]; if (f) { f(e.data.failed ? null : e.data.move, e.data.failed); } };
        botWorker.onerror = function () { botWorker = false; var pend = botCbs; botCbs = {}; Object.keys(pend).forEach(function (k) { pend[k](null, true); }); };
      } catch (e) { botWorker = false; }
    }
    if (!botWorker) { cb(botThinkHere(depth, win, ext)); return; }
    var id = ++botReq, done = false, b0 = board, t0 = turn;
    var fin = function (m, failed) {
      if (done) { return; } done = true; clearTimeout(guard);
      if (failed && board === b0 && turn === t0) { m = botThinkHere(depth, win, ext); } /* worker trouble: think here */
      cb(m);
    };
    var guard = setTimeout(function () { delete botCbs[id]; fin(null, true); }, 15000);
    botCbs[id] = fin;
    botWorker.postMessage({ id: id, board: board, color: turn, seen: seen, depth: depth, win: win,
      g: { EVAL_W: botBrain(), FORESIGHT_BAN: FORESIGHT_BAN, PYRE_LIT: PYRE_LIT, RAISE_POOL: RAISE_POOL, RING: RING, SEARCH_EXT: ext, SEARCH_PLY: SEARCH_PLY,
        SHOVE_BAN: SHOVE_BAN ? { fromR: SHOVE_BAN.fromR, fromC: SHOVE_BAN.fromC, tr: SHOVE_BAN.tr, tc: SHOVE_BAN.tc, current: SHOVE_BAN.board === board } : null } });
  }
  function scheduleBot() {
    if (!botTurnNow() || gameOver) { return; }
    var seq = moveSeq, wantDelay = watchMode ? Math.max(700, thinkDelay()) : thinkDelay(), t0 = Date.now();
    setTimeout(function computerTurn() {
      if (gameOver || !botTurnNow() || seq !== moveSeq) { return; }
      /* Wait while the player is reviewing history. */
      if (viewIndex !== null) { setTimeout(computerTurn, 400); return; }
      if (foresightBusy) { return; }
      if (botForesight()) { return; }
      /* Same search the balance sim uses, 3 moves deep, picking
         among near-best moves so games vary. */
      SEARCH_PLY = ply;
      /* Opening book: Black's best-tested replies to White's strongest first moves. */
      var move = null;
      if (ply === 1 && lastMove && turn === "b") {
        var bk = OPENING_BOOK[lastMove.fromR + "," + lastMove.fromC + "," + lastMove.toR + "," + lastMove.toC];
        if (bk) {
          var opts = playableMoves(board, "b", seen).filter(function (m) {
            return bk.some(function (b) { return b[0] === m.fromR + "," + m.fromC + "," + m.toR + "," + m.toC && b[1] === m.kind; });
          });
          if (opts.length) { move = opts[Math.floor(Math.random() * opts.length)]; }
        }
      }
      function play(move) {
        /* Its real thinking time counts toward the human-feeling pause. */
        var rest = Math.max(0, wantDelay - (Date.now() - t0));
        if (move) { setTimeout(function () { if (gameOver || seq !== moveSeq || !botTurnNow()) { return; } doMove(move); }, rest); }
      }
      if (move) { play(move); return; }
      /* Squire (easy): older brain, 2 deep, often a looser move.
         Knight (med): trained brain, 2 deep, a near-best move.
         Sovereign (hard): trained brain, 3 deep, the best move. */
      if (botDiff === "easy" && !watchMode) { botThink(2, Math.random() < 0.3 ? 120 : 35, false, play); }
      else if (botDiff === "med" && !watchMode) { botThink(2, 15, true, play); }
      else { botThink(3, 2, true, play); }
    }, animWait());
  }

  /* Vs computer, undo takes back the last full round (your move and the
     computer reply), or just your move if the reply has not happened or
     the game ended on it. In 2-player it takes back one move. Snapshots
     restore fallen pieces, turn, repetition counts, and win state. */
  /* Online take-back: undo back to just before `who` made their last
     move (and the reply after it), on both boards the same way. */
  function takeback(who) {
    if (!undoStack.length) { return false; }
    var idx = -1;
    for (var i = undoStack.length - 1; i >= 0; i--) { if (undoStack[i].turn === who) { idx = i; break; } }
    if (idx < 0) { return false; }
    var snap = undoStack[idx];
    undoStack.length = idx;
    moveSeq++;
    board = cloneBoard(snap.board); turn = snap.turn; ply = snap.ply; RING = snap.ring;
    moveLog.length = snap.log; lastMove = snap.lastMove; seen = Object.assign({}, snap.seen);
    armyRestore(snap.army); if (snap.score) { score = { w: snap.score.w, b: snap.score.b }; }
    if (snap.gstats) { gstats = JSON.parse(snap.gstats); }
    selected = null; selectedMoves = []; pendingChoice = null;
    gameOver = false; clockOver = false; clockLast = Date.now(); overDismissed = false; voidEnding = false; document.body.classList.remove("spyreDim");
    render(colorName(turn) + " to move", remoteTurnNow() ? "Waiting for " + passNames[turn] + "..." : "Tap a " + colorName(turn) + " piece.");
    return true;
  }
  var takebackAsked = null;
  function askTakeback() {
    var me = online.myColor;
    if (gameOver || !undoStack.some(function (u) { return u.turn === me; })) { chatAdd("", "Nothing to take back yet."); return; }
    if (takebackAsked === ply) { return; }
    takebackAsked = ply;
    onlineSend({ t: "undoReq", ply: ply });
    chatAdd("", "You asked to take back your last move. Waiting for " + passNames[me === "w" ? "b" : "w"] + "...");
  }
  function offerTakeback(reqPly) {
    var them = online.myColor === "w" ? "b" : "w";
    var line = document.createElement("div");
    line.className = "chatLine sys";
    line.appendChild(document.createTextNode(passNames[them] + " wants to take back their last move. "));
    [["Allow", true], ["No", false]].forEach(function (o) {
      var bt = document.createElement("button");
      bt.type = "button"; bt.className = "chatBtn"; bt.textContent = o[0];
      bt.addEventListener("click", function () {
        line.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        if (ply !== reqPly) { chatAdd("", "Too late: the board has moved on."); return; }
        onlineSend({ t: o[1] ? "undoOk" : "undoNo", ply: reqPly });
        if (o[1]) { takeback(them); chatAdd("", "Move taken back."); } else { chatAdd("", "You said no."); }
      });
      line.appendChild(bt);
    });
    chatLog.appendChild(line); chatLog.scrollTop = chatLog.scrollHeight;
  }
  function undo() {
    goLive();
    if (online && online.ready) { askTakeback(); return; } /* online: ask your opponent */
    if (!undoStack.length) { return; }
    moveSeq++;
    var snap;
    do {
      snap = undoStack.pop();
      board = cloneBoard(snap.board);
      turn = snap.turn;
      ply = snap.ply; RING = snap.ring; moveLog.length = snap.log;
      lastMove = snap.lastMove;
      seen = Object.assign({}, snap.seen);
      lastPush = snap.lastPush || null;
      SHOVE_BAN = snap.shoveBan ? { board: board, fromR: snap.shoveBan.fromR, fromC: snap.shoveBan.fromC, tr: snap.shoveBan.tr, tc: snap.shoveBan.tc } : null;
      armyRestore(snap.army); if (snap.score) { score = { w: snap.score.w, b: snap.score.b }; }
      if (snap.gstats) { gstats = JSON.parse(snap.gstats); }
    } while (vsComputer && snap.turn !== "w" && undoStack.length);
    selected = null;
    selectedMoves = [];
    pendingChoice = null;
    gameOver = false; clockOver = false; clockLast = Date.now(); overDismissed = false; voidEnding = false; document.body.classList.remove("spyreDim");
    render(colorName(turn) + " to move", "Tap a " + colorName(turn) + " piece.");
  }

  /* Where a move lands, for matching a tapped square. */
  function moveSquare(m) {
    if (m.kind === "pull" || m.kind === "sacrifice" || m.kind === "shoot" || m.kind === "draw" || m.kind === "cleanse") {
      return m.targetR + "," + m.targetC;
    }
    return m.toR + "," + m.toC;
  }
  var CHOICE_WORD = { move: "move", push: "push", swap: "swap", pull: "pull", stomp: "Fat Foot",
    shoot: "shoot", sacrifice: "pull over the cliff" };
  /* Choice icons, drawn pointing north and turned toward the action.
     Push: one bold arrow the way the piece is driven. Swap: two arrows
     passing each other. Pull: arrow back toward the Gargoyle.
     Sacrifice: X. Select: that piece's own icon. */
  var CHOICE_ICON = {
    push: '<path d="M20 4 L32 18 H24.5 V36 H15.5 V18 H8 Z"/>',
    pull: '<path d="M20 4 L32 18 H24.5 V36 H15.5 V18 H8 Z"/>',
    swap: '<path d="M13 3 L22 13 H16.5 V37 H9.5 V13 H4 Z"/>' +
      '<path d="M27 37 L18 27 H23.5 V3 H30.5 V27 H36 Z"/>',
    sacrifice: '<path d="M8 4 L20 16 L32 4 L36 8 L24 20 L36 32 L32 36 ' +
      'L20 24 L8 36 L4 32 L16 20 L4 8 Z"/>',
    move: '<circle cx="20" cy="20" r="7"/>',
    shoot: '<circle cx="20" cy="20" r="14" fill="none" stroke="#000" ' +
      'stroke-width="4"/><circle cx="20" cy="20" r="5"/>'
  };
  function choiceDir(m) {
    var pullish = m.kind === "pull" || m.kind === "sacrifice";
    var tr = pullish ? m.targetR : m.toR;
    var tc = pullish ? m.targetC : m.toC;
    var dr = Math.sign(tr - m.fromR), dc = Math.sign(tc - m.fromC);
    if (pullish) { dr = -dr; dc = -dc; } /* comes toward him */
    return Math.atan2(dc, -dr) * 180 / Math.PI;
  }
  function renderChoice() {
    if (!pendingChoice) {
      if (!choiceEl.hidden) { choiceEl.hidden = true; choiceEl.innerHTML = ""; choiceEl._html = ""; }
      return;
    }
    var n = pendingChoice.opts.length + 1, cell = 100 / 9; /* +1: the red cancel button */
    var r = pendingChoice.r, c = pendingChoice.c;
    var words = !pendingChoice.opts.some(function (o) { return o.select || (o.move && o.move.promote); });
    choiceEl.classList.toggle("bar", words);
    if (words) {
      if (choiceEl.parentNode !== document.body) { document.body.appendChild(choiceEl); }
      var br = boardEl.getBoundingClientRect(), cp = br.width / 9;
      var fl = boardEl.classList.contains("flipped");
      var vr = fl ? 8 - r : r, vc = fl ? 8 - c : c;
      var bw = Math.min(br.width, n * 62), bh = 54;
      var lx = Math.max(br.left, Math.min(br.right - bw, br.left + (vc + 0.5) * cp - bw / 2));
      /* Right above the square you tapped (never on it). If that would cover
         your selected piece or leave the screen, go right below instead. */
      var above = br.top + vr * cp - bh - 4, below = br.top + (vr + 1) * cp + 4;
      function hits(top) {
        if (!selected) { return false; }
        var sr = fl ? 8 - selected.r : selected.r, sc = fl ? 8 - selected.c : selected.c;
        var sx = br.left + sc * cp, sy = br.top + sr * cp;
        return lx < sx + cp - 2 && lx + bw > sx + 2 && top < sy + cp - 2 && top + bh > sy + 2;
      }
      /* Try above, below, then beside the tapped square; keep the first spot
         that is fully on screen and doesn't cover the selected piece. Then
         clamp to the visible screen so it's never cut off (desktop, iPad). */
      var vv = window.visualViewport, vx0 = vv ? vv.offsetLeft : 0, vy0 = vv ? vv.offsetTop : 0;
      var vw = vv ? vv.width : window.innerWidth, vh = vv ? vv.height : window.innerHeight;
      function onScreen(x, y) { return x >= vx0 + 4 && y >= vy0 + 4 && x + bw <= vx0 + vw - 4 && y + bh <= vy0 + vh - 4; }
      function hitsAt(x, y) { var keep = lx; lx = x; var h = hits(y); lx = keep; return h; }
      var sqL = br.left + vc * cp, sqT = br.top + vr * cp, midY = sqT + cp / 2 - bh / 2;
      var cands = [[lx, above], [lx, below], [sqL + cp + 4, midY], [sqL - bw - 4, midY]];
      var pick = null;
      for (var ci = 0; ci < cands.length && !pick; ci++) { if (onScreen(cands[ci][0], cands[ci][1]) && !hitsAt(cands[ci][0], cands[ci][1])) { pick = cands[ci]; } }
      if (!pick) { pick = above >= vy0 + 4 ? [lx, above] : [lx, below]; }
      lx = Math.max(vx0 + 4, Math.min(vx0 + vw - bw - 4, pick[0]));
      var ty = Math.max(vy0 + 4, Math.min(vy0 + vh - bh - 4, pick[1]));
      choiceEl.style.left = lx + "px"; choiceEl.style.top = ty + "px";
      choiceEl.style.width = bw + "px"; choiceEl.style.height = bh + "px";
    } else if (choiceEl.parentNode !== boardEl) { boardEl.appendChild(choiceEl); }
    var row = r === 0 ? 1 : r - 1;
    var wide = pendingChoice.opts.some(function (o) { return !o.select && !(o.move && o.move.promote); }) ? 2.3 : 1;
    var w = Math.min(9, n * wide);
    var col = Math.max(0, Math.min(9 - w, c + 0.5 - w / 2));
    if (!words) {
      choiceEl.style.top = (row * cell) + "%";
      choiceEl.style.left = (col * cell) + "%";
      choiceEl.style.width = (w * cell) + "%";
      choiceEl.style.height = cell + "%";
    }
    var chHtml = pendingChoice.opts.map(function (o, i) {
      var inner;
      if (o.select || (o.move && (o.move.promote || o.move.kind === "raise"))) {
        /* Raise the dead shows the real piece, same silhouette as on the board. */
        var ps = o.select || { color: turn, type: o.move.kind === "raise" ? (o.move.raise === "spear" ? "infantry" : o.move.raise) : o.move.promote };
        inner = '<span class="piece ' + ps.color + " " + ps.type +
          '">' + pieceSvg(ps.type) + "</span>";
      } else {
        /* Icons, no words: what the move does at a glance. */
        var k = o.move.kind;
        var ic = k === "raise" ? "raise_" + o.move.raise : k === "push" ? "shove" : k === "pull" || k === "draw" ? "pull" : k === "swap" ? (o.move.recall ? "recall" : "swap") :
          k === "shoot" ? "shoot" : k === "sacrifice" ? "sacrifice" : k === "cleanse" ? "cleanse" : k === "stomp" ? "stomp" : o.move.jump ? "jump" : "move";
        /* Shove and pull point the way the piece will go. */
        var rot = "";
        if (ic === "shove" || ic === "pull") {
          var vr = ic === "shove" ? o.move.dirR : o.move.fromR - o.move.targetR;
          var vc = ic === "shove" ? o.move.dirC : o.move.fromC - o.move.targetC;
          /* Icons are drawn with shove pointing up and pull pointing down. */
          var ang = Math.atan2(vr, vc) * 180 / Math.PI + (ic === "shove" ? 90 : -90) + (boardEl.classList.contains("flipped") ? 180 : 0);
          rot = ' style="transform: rotate(' + Math.round(ang) + 'deg)"';
        }
        inner = '<span class="ico ' + ic + '"' + rot + '>' + ACT_ICON[ic] + "</span>";
      }
      return '<button type="button" data-i="' + i + '" aria-label="' +
        o.label + '">' + inner + "</button>";
    }).join("") + '<button type="button" class="choiceCancel" data-i="-1" aria-label="Cancel"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span></button>';
    /* Only rebuild the buttons when they change. The clock re-renders 4
       times a second; rebuilding mid-tap swapped the button out from under
       your finger, so taps were lost and needed a second try. */
    if (choiceEl._html !== chHtml) { choiceEl.innerHTML = chHtml; choiceEl._html = chHtml; }
    choiceEl.hidden = false;
  }


  /* Action icons for the choice menu (24x24, drawn in currentColor). */
  var ACT_ICON = (function () {
    var S = "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'>";
    var d = {
      move: "<path d='M4 12h14'/><path d='M13 6.5 18.5 12 13 17.5'/>",
      shove: "<svg viewBox='0 0 24 24' fill='currentColor' stroke='none'><path d='M12 2 L18 9 H14 V17 H10 V9 H6 Z'/><rect x='5' y='18' width='14' height='3.2'/></svg>",
      pull: "<svg viewBox='0 0 24 24' fill='currentColor' stroke='none'><path d='M12 17 L18 10 H14 V2 H10 V10 H6 Z'/><rect x='5' y='18' width='14' height='3.2'/></svg>",
      swap: "<svg viewBox='0 0 24 24' fill='currentColor' stroke='none'><path d='M7.5 3 L12 8.5 H9.4 V21 H5.6 V8.5 H3 Z'/><path d='M16.5 21 L12 15.5 H14.6 V3 H18.4 V15.5 H21 Z'/></svg>",
      shoot: "<circle cx='12' cy='12' r='8.5'/><circle cx='12' cy='12' r='4'/><circle cx='12' cy='12' r='1' fill='currentColor'/>",
      sacrifice: "<path d='M12 3C7.3 3 4 6.2 4 10.4c0 2.5 1.1 4.3 3 5.4V19c0 .8.6 1.4 1.4 1.4h7.2c.8 0 1.4-.6 1.4-1.4v-3.2c1.9-1.1 3-2.9 3-5.4C20 6.2 16.7 3 12 3z' stroke-width='2'/><circle cx='8.9' cy='11' r='2' fill='currentColor' stroke='none'/><circle cx='15.1' cy='11' r='2' fill='currentColor' stroke='none'/><path d='M12 13.6l-1 2h2z' fill='currentColor' stroke-width='1'/><path d='M7.2 17.4h9.6' stroke-width='1.4'/><path d='M9.6 17.4v3M12 17.4v3M14.4 17.4v3' stroke-width='1.4'/>",
      stomp: "<path d='M8 3.5h5.5v7.5l5 2.2c1.3.6 2 1.6 2 3V17H6.5v-3.2L8 11z' fill='currentColor' stroke-width='1.4'/><path d='M3 20.5h4M10 20.5h4M17 20.5h4' stroke-width='2'/>",
      jump: "<path d='M3.5 18C5 9 15 6 19 15'/><path d='M14.5 14.5 19.5 16l1-5'/><path d='M3 21h18' stroke-width='1.6' opacity='0.5'/>",
      cleanse: "<path d='M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5M5.3 5.3l3.2 3.2M15.5 15.5l3.2 3.2M18.7 5.3l-3.2 3.2M8.5 15.5l-3.2 3.2' stroke-width='2'/><circle cx='12' cy='12' r='2.2' fill='currentColor' stroke='none'/>",
      recall: "<circle cx='12' cy='12' r='9.5' stroke-width='1.8' stroke-dasharray='3 3'/><path d='M7.5 15h9l.9-5.6-3.1 2.2L12 8l-2.3 3.6-3.1-2.2z' fill='currentColor' stroke-width='1.4'/>",
      /* Raise: the button above the Mage, and one simple glyph per piece he can bring back. */
      raise: "<path d='M12 17V5'/><path d='M7.5 9.5 12 5l4.5 4.5'/><path d='M4 20.5h16' stroke-width='2'/><path d='M5 14.5l1.2-.6M19 14.5l-1.2-.6M4.5 10l1.1.2M19.5 10l-1.1.2' stroke-width='1.6'/>",
      raise_highguard: "<path d='M12 3l7 2.8V11c0 4.8-3 8.2-7 10-4-1.8-7-5.2-7-10V5.8z'/><path d='M12 8v8M8.8 11.5h6.4' stroke-width='2'/>",
      raise_infantry: "<path d='M12 2.5l2 3.5v10h-4V6z' fill='currentColor' stroke-width='1.6'/><path d='M7 16h10M12 16v5.5' stroke-width='2.4'/>",
      raise_brute: "<rect x='4' y='4' width='12' height='7' rx='1.2' fill='currentColor' stroke-width='1.6'/><path d='M10 11v10.5' stroke-width='3'/>",
      raise_archer: "<path d='M7 3c7.5 3 7.5 15 0 18'/><path d='M7 3v18' stroke-width='1.4'/><path d='M3 12h17.5M17 8.5l3.5 3.5-3.5 3.5' stroke-width='2'/>",
      raise_gargoyle: "<path d='M3 18c2-8.5 8-13 18-14-3 4-4 6.5-3 9.5-3-1-5.2 0-6 3-2-2-5.5-1.5-9 1.5z' fill='currentColor' stroke-width='1.4'/>",
      raise_wraith: "<path d='M6 21V11a6 6 0 0 1 12 0v10l-3-2.5-3 2.5-3-2.5z' fill='currentColor' stroke-width='1.4'/><circle cx='9.7' cy='11' r='1.3' fill='#1a1220' stroke='none'/><circle cx='14.3' cy='11' r='1.3' fill='#1a1220' stroke='none'/>",
      raise_spear: "<path d='M5 19L17 7' stroke-width='2.4'/><path d='M15 4.5l5-1.5-1.5 5z' fill='currentColor' stroke-width='1.6'/><path d='M3.5 20.5l2-2' stroke-width='2.4'/>",
      raise_wall: "<rect x='3' y='5' width='18' height='14' rx='1'/><path d='M3 12h18M9 5v7M15 12v7' stroke-width='1.8'/>"
    };
    var out = {};
    Object.keys(d).forEach(function (k) { out[k] = d[k].indexOf("<svg") === 0 ? d[k] : S + d[k] + "</svg>"; });
    return out;
  })();
  /* One rule for every tap while a piece is selected: if the square
     means exactly one thing, it happens. If it could mean two things
     (push or swap, push or pull, act on your own piece or select it,
     or a sacrifice that needs confirming), plain text buttons appear
     under the status line and you tap the one you mean. */
  var suppressClick = false;
  boardEl.addEventListener("click", function (event) {
    if (suppressClick) { suppressClick = false; return; }
    var cell = event.target.closest(".sq");
    if (!cell) { return; }
    onBoardTap(Number(cell.getAttribute("data-r")), Number(cell.getAttribute("data-c")));
  });
  function onBoardTap(r, c) {
    if (setupMode) { setupTap(r, c); return; }
    cardAt = board[r] && board[r][c] ? { r: r, c: c } : null; /* any piece, yours or theirs, shows on the piece card */
    pieceCardKey = "?"; setTimeout(function () { try { renderPieceCard(); } catch (e) {} }, 0);
    if (viewIndex !== null) { return; }
    if (!gameOver && selected && leapTargets.length) {
      var lt = leapTargets.filter(function (x) { return x.r === r && x.c === c; })[0];
      var stepHere = selectedMoves.some(function (m) { return m.toR === r && m.toC === c; });
      if (lt && !stepHere) {
        if (leapArm && leapArm.r === r && leapArm.c === c) { doLeap(lt); return; }
        leapArm = { r: r, c: c };
        render(statusEl.textContent, PYRE_LIT && r === 4 && c === 4 ? "Step into the Spyre? Tap again to choose it. This ends the game." :
          "Leap from the tower? Tap again to choose it. This ends the game.");
        return;
      }
    }
    leapArm = null;
    if (!inside(r, c) || isCorner(r, c)) { return; }
    if (gameOver) { return; }
    var hadPeek = peek;
    peek = null; peekMoves = [];
    var tp = board[r][c];
    var other = turn === "w" ? "b" : "w";
    /* Tap an opponent piece (like chess.com): faded preview of what it
       could do on its next turn. Tap it again to hide. */
    var peekTarget = tp && tp.type !== "queen" &&
      (tp.color === other || inputLocked());
    var foeQueen = tp && tp.type === "queen" && (tp.color === other || inputLocked());
    if (inputLocked()) {
      if (foeQueen) { render(statusEl.textContent, pieceLabel(tp)); return; }
      if (peekTarget && !(hadPeek && hadPeek.r === r && hadPeek.c === c)) { showPeek(r, c); }
      else { render(statusEl.textContent, hintEl.textContent); }
      return;
    }
    if (pendingChoice) {
      pendingChoice = null; selected = null; selectedMoves = [];
      render(colorName(turn) + " to move", "Choice cancelled.");
      return;
    }
    var p = board[r][c];
    var canSelect = p && p.color === turn && p.type !== "queen";

    if (selected) {
      if (selected.r === r && selected.c === c) {
        selected = null;
        selectedMoves = [];
        render(colorName(turn) + " to move",
          "Selection cancelled. Tap a " + colorName(turn) + " piece.");
        return;
      }
      var key = r + "," + c;
      var matches = selectedMoves.filter(function (m) {
        return moveSquare(m) === key;
      });
      var options = matches.map(function (m) {
        return { label: m.promote ? "become " + NAME[m.promote] : CHOICE_WORD[m.kind], move: m };
      });
      /* Pop-ups show only actions, and only when there is a real choice.
         A single action happens right away; tap outside a pop-up to cancel. */
      if (options.length === 1) {
        doMove(options[0].move);
        return;
      }
      if (options.length) {
        pendingChoice = { r: r, c: c, opts: options };
        render(colorName(turn) + " to move",
          (matches.some(function (m) { return m.kind === "sacrifice"; })
            ? "Sacrifice: he goes down with it, over the edge or into the Spyre. "
            : "Pick one. ") + "Tap elsewhere to cancel.");
        return;
      }
    }
    /* A tap that does nothing says why, so a blocked pull or push never
       looks like a broken board. */
    var why = selected ? whyNot(selected.r, selected.c, r, c) : null;
    if (why && !(whyTap && whyTap.r === r && whyTap.c === c)) {
      whyTap = { r: r, c: c };
      render(colorName(turn) + " to move", why + (canSelect ? " Tap it again to select it." : ""));
      return;
    }
    whyTap = null;
    if (canSelect) { select(r, c); return; }
    if (foeQueen && !selected) { render(statusEl.textContent, pieceLabel(tp)); return; }
    if (peekTarget && !selected && !(hadPeek && hadPeek.r === r && hadPeek.c === c)) {
      showPeek(r, c); return;
    }
    selected = null;
    selectedMoves = [];
    render(colorName(turn) + " to move", "Tap a " + colorName(turn) + " piece.");
  }
  var whyTap = null;
  var peek = null, peekMoves = [];
  function showPeek(r, c) {
    var pc = board[r][c];
    peek = { r: r, c: c };
    peekMoves = playableMoves(board, pc.color, seen).filter(function (m) {
      return m.fromR === r && m.fromC === c;
    });
    render(statusEl.textContent, pieceLabel(pc));
  }
  function whyNot(fr, fc, r, c) {
    var p = board[fr][fc], t = board[r][c];
    if (!p || !t) { return null; }
    var dr = r - fr, dc = c - fc;
    if (p.type === "gargoyle" && t.color !== p.color && Math.max(Math.abs(dr), Math.abs(dc)) === 1) {
      return "The Gargoyle can't push enemies, only pull them (he needs an empty square behind him).";
    }
    if (p.type === "archer" && t.color !== p.color) {
      /* Explain a blocked shot along a straight or diagonal line. */
      var adr = Math.abs(dr), adc = Math.abs(dc);
      if (adr === 0 || adc === 0 || adr === adc) {
        var ur = Math.sign(dr), uc = Math.sign(dc), qr = fr + ur, qc = fc + uc;
        while (qr !== r || qc !== c) {
          if (board[qr][qc] && board[qr][qc].color !== p.color) { return "The arrow stops at the first enemy in its path."; }
          qr += ur; qc += uc;
        }
        if (t.type === "wall") { return "Walls can't be shot."; }
        return null;
      }
    }
    if (t.type === "highguard" && p.type === "archer") { return "A Templar blocks arrows: he can't be shot or pinned."; }
    if (p.type === "mage") {
      if (t.color === p.color) { return null; }
      return null;
    }
    if (p.type === "highguard" && t.color === p.color && t.type !== "queen") { return "A Templar only swaps with his Empress."; }
    if (Math.max(Math.abs(dr), Math.abs(dc)) !== 1) { return null; }
    var mine = t.color === p.color;
    var br = r + dr, bc = c + dc;
    var beyondBlocked = !drop(br, bc) && !!board[br][bc];
    if (p.type === "gargoyle") {
      var rr = fr - dr, rc = fc - dc;
      var pushWhy = beyondBlocked ? " Can't push: the square behind it is taken." :
        (!inside(br, bc) && mine ? " Can't push it off: your own pieces never fall." : "");
      if (!inside(rr, rc) || isCorner(rr, rc)) { return "No room behind the Gargoyle to pull: he's on the edge." + pushWhy; }
      if (board[rr][rc]) { return "Can't pull: the square behind the Gargoyle is taken." + pushWhy; }
      return pushWhy ? pushWhy.slice(1) : null;
    }
    if (p.type === "highguard") {
      var n = 0, lr = r, lc = c, enemyWall = false, wallSeen = false, wallMidW = false;
      while (inside(lr, lc) && board[lr][lc]) {
        if (wallSeen) { wallMidW = true; }
        if (board[lr][lc].type === "wall") { wallSeen = true; }
        if (board[lr][lc].type === "wall" && board[lr][lc].color !== p.color) { enemyWall = true; }
        n++; lr += dr; lc += dc;
      }
      if (enemyWall) { return "Enemies can never move a Wall."; }
      if (wallSeen && n > 1) { return "A Templar can't push a row with a Wall in it."; }
      if (n > 2) { return "The Templar pushes at most 2 pieces; that line has " + n + "."; }
      if (drop(lr, lc) && board[lr - dr][lc - dc].color === p.color) { return "Your own pieces never fall."; }
    }
    if (p.type === "wall") { return mine ? null : "The Wall can't push."; }
    if (p.type === "archer") { return mine ? null : null; }
    if (beyondBlocked) { return "Can't push: the square behind it is taken."; }
    if (!inside(br, bc) && mine) { return "Your own pieces never fall."; }
    return null;
  }

  /* ---- move animations ----
     After each move the board is drawn in its new state, then each moved
     piece is slid in from where it was (transform only, so the board
     never shifts). Birdsong shots fly an arrow first; pieces that fall
     slide over the edge, shrink and fade. */
  /* The computer takes a human-feeling pause: usually 0.8 to 2 s,
     sometimes a longer think, never an instant reply. */
  function thinkDelay() {
    var d = 800 + Math.random() * 1200;
    if (Math.random() < 0.2) { d += 800 + Math.random() * 1500; }
    return d;
  }
  function planFx(m, b) {
    var fx = { slides: [], falls: [], arrow: null };
    function slide(r1, c1, r2, c2, delay, dur, windup) { fx.slides.push({ r1: r1, c1: c1, r2: r2, c2: c2, delay: delay || 0, dur: dur, windup: windup }); }
    function moveLine(line, dr, dc, delay, dur) {
      line.forEach(function (d) {
        var nr = d.r + dr, nc = d.c + dc;
        if (drop(nr, nc)) { fx.falls.push({ r: d.r, c: d.c, p: b[d.r][d.c], dr: dr, dc: dc, delay: delay,
          burn: PYRE_LIT && nr === 4 && nc === 4 }); }
        else { slide(d.r, d.c, nr, nc, delay, dur); }
      });
    }
    if (m.kind === "move") { slide(m.fromR, m.fromC, m.toR, m.toC); }
    else if (m.kind === "push" && m.heavy) {
      /* Heavy Shove: he heaves back, then drives in; the row grinds along slowly */
      fx.heavy = { line: m.line.map(function (d) { return { r: d.r + m.dirR, c: d.c + m.dirC }; }), at: HEAVY_HIT };
      slide(m.fromR, m.fromC, m.toR, m.toC, 0, HEAVY_HIT + 380, true);
      moveLine(m.line, m.dirR, m.dirC, HEAVY_HIT, 420);
    }
    else if (m.kind === "push") {
      slide(m.fromR, m.fromC, m.toR, m.toC);
      moveLine(m.line, m.dirR, m.dirC, 0);
    } else if (m.kind === "shoot") {
      fx.arrow = { r1: m.fromR, c1: m.fromC, r2: m.targetR, c2: m.targetC, friendly: !!m.friendly, fire: !!m.fire && !m.friendly, blocked: !!m.blocked };
      var dist = Math.max(Math.abs(m.targetR - m.fromR), Math.abs(m.targetC - m.fromC));
      if (m.dist === 0) { /* pinned in place, no push */ }
      else if (m.dist === 2 && !m.falls) {
        slide(m.targetR, m.targetC, m.targetR + 2 * m.dirR, m.targetC + 2 * m.dirC, arrowTime(fx.arrow) - 20);
      } else if (m.dist === 2) {
        var f1r = m.targetR + m.dirR, f1c = m.targetC + m.dirC;
        fx.falls.push({ r: m.targetR, c: m.targetC, p: b[m.targetR][m.targetC], dr: 2 * m.dirR, dc: 2 * m.dirC,
          delay: arrowTime(fx.arrow) - 20, burn: PYRE_LIT && f1r + m.dirR === 4 && f1c + m.dirC === 4 });
      } else { moveLine(m.line, m.dirR, m.dirC, arrowTime(fx.arrow) - 20); }
    } else if (m.kind === "cleanse") {
      fx.spell = { r: m.targetR, c: m.targetC };
      fx.zap = { r1: m.fromR, c1: m.fromC, r2: m.targetR, c2: m.targetC, white: true };
    } else if (m.kind === "stomp") {
      /* Fat Foot: a heavy stomp, the ground shakes, the square caves in */
      fx.heavy = { line: [{ r: m.toR, c: m.toC }], at: 60 };
      fx.hole = { r: m.toR, c: m.toC };
    } else if (m.kind === "draw") {
      fx.zap = { r1: m.fromR, c1: m.fromC, r2: m.targetR, c2: m.targetC };
      if (m.falls) {
        fx.falls.push({ r: m.targetR, c: m.targetC, p: b[m.targetR][m.targetC], dr: m.dirR, dc: m.dirC, delay: 160,
          burn: PYRE_LIT && m.toR === 4 && m.toC === 4 });
      } else { slide(m.targetR, m.targetC, m.toR, m.toC, 160); }
    } else if (m.kind === "pull") {
      slide(m.fromR, m.fromC, m.toR, m.toC);
      slide(m.targetR, m.targetC, m.fromR, m.fromC);
    } else if (m.kind === "raise") {
      /* Raise: the Mage crumbles to violet dust and the fallen piece rises out of the ground. */
      fx.raise = { r: m.fromR, c: m.fromC, p: b[m.fromR][m.fromC] };
    } else if (m.kind === "swap" && m.recall) {
      /* Recall: no slide. Both dissolve into white light and reappear. */
      fx.recall = { t: { r: m.fromR, c: m.fromC, p: b[m.fromR][m.fromC] }, q: { r: m.toR, c: m.toC, p: b[m.toR][m.toC] } };
    } else if (m.kind === "swap") {
      slide(m.fromR, m.fromC, m.toR, m.toC);
      slide(m.toR, m.toC, m.fromR, m.fromC);
    } else if (m.kind === "sacrifice") {
      var dr = Math.sign(m.fromR - m.targetR), dc = Math.sign(m.fromC - m.targetC);
      var intoFire = PYRE_LIT && m.fromR + dr === 4 && m.fromC + dc === 4;
      fx.falls.push({ r: m.fromR, c: m.fromC, p: b[m.fromR][m.fromC], dr: dr, dc: dc, delay: 0, burn: intoFire });
      fx.falls.push({ r: m.targetR, c: m.targetC, p: b[m.targetR][m.targetC], dr: dr, dc: dc, delay: 60, burn: intoFire });
    }
    return fx;
  }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Arc control point: lifted toward the top of the screen, more for
     longer shots, so arrows visibly fly over the pieces. */
  function arcControl(p0, p2) {
    /* Straight shots: the control point is the midpoint. */
    return { x: (p0.x + p2.x) / 2, y: (p0.y + p2.y) / 2 };
  }
  function arrowTime(A) {
    return 160 + Math.max(Math.abs(A.r2 - A.r1), Math.abs(A.c2 - A.c1)) * 55;
  }


  /* ---- Cracks: the doomed squares split open over the last 5 moves,
     glowing redder each move, until they break away. ---- */
  function crackCls(left, r, c) {
    var stage = Math.max(1, Math.min(5, Math.ceil((11 - left) / 2)));
    return " crk k" + stage + " cv" + ((r * 7 + c * 3) % 4);
  }
  (function buildCracks() {
    function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
    function crackSet(seed) {
      var R = rng(seed), segs = [];
      /* a few jagged cracks, each starting at an edge and wandering in */
      function walk(x, y, ang, n, depth) {
        for (var i = 0; i < n; i++) {
          ang += (R() - 0.5) * 1.1;
          var len = 7 + R() * 9, nx = x + Math.cos(ang) * len, ny = y + Math.sin(ang) * len;
          segs.push([x, y, nx, ny, depth]);
          if (depth < 2 && R() < 0.35) { walk(nx, ny, ang + (R() < 0.5 ? 1 : -1) * (0.7 + R() * 0.6), 2 + (R() * 2 | 0), depth + 1); }
          x = nx; y = ny;
          if (x < -5 || x > 105 || y < -5 || y > 105) { break; }
        }
      }
      var starts = [[0, 20 + R() * 60, 0], [100, 20 + R() * 60, Math.PI], [20 + R() * 60, 0, Math.PI / 2], [20 + R() * 60, 100, -Math.PI / 2]];
      for (var k = 0; k < 6; k++) { var st = starts[(k + (seed % 4)) % 4]; walk(st[0] + (k > 3 ? 15 : 0), st[1], st[2] + (k > 3 ? 0.4 : 0), 6 + (R() * 3 | 0), 0); }
      /* reveal order: main cracks first from the edges, branches later */
      return segs.map(function (g, i) { g.push(i + g[4] * 12); return g; }).sort(function (a, b) { return a[5] - b[5]; });
    }
    var css = "";
    for (var v = 0; v < 4; v++) {
      var segs = crackSet(1234 + v * 977);
      for (var k = 1; k <= 5; k++) {
        var n = Math.ceil(segs.length * [0.07, 0.2, 0.4, 0.66, 1][k - 1]), d = "", glow = "";
        for (var i = 0; i < n; i++) {
          var g = segs[i], w = (g[4] ? 0.8 : 1.3) + (k - 1) * (g[4] ? 0.5 : 1.1);
          d += "<line x1='" + g[0].toFixed(1) + "' y1='" + g[1].toFixed(1) + "' x2='" + g[2].toFixed(1) + "' y2='" + g[3].toFixed(1) + "' stroke-width='" + w.toFixed(1) + "'/>";
          if (k >= 3) { glow += "<line x1='" + g[0].toFixed(1) + "' y1='" + g[1].toFixed(1) + "' x2='" + g[2].toFixed(1) + "' y2='" + g[3].toFixed(1) + "' stroke-width='" + (w * 0.45).toFixed(1) + "'/>"; }
        }
        var chips = "";
        if (k >= 4) {
          var CR = rng(55 + v * 31 + k);
          for (var q = 0; q < (k === 4 ? 2 : 5); q++) {
            var g2 = segs[(CR() * n) | 0], cx = g2[2], cy = g2[3], rr = 3 + CR() * (k === 4 ? 4 : 7), pts = [];
            for (var a = 0; a < 5; a++) { var an = a / 5 * Math.PI * 2 + CR() * 0.8, rad = rr * (0.6 + CR() * 0.6); pts.push((cx + Math.cos(an) * rad).toFixed(1) + "," + (cy + Math.sin(an) * rad).toFixed(1)); }
            chips += "<polygon points='" + pts.join(" ") + "' fill='#000' stroke='rgba(255,245,225,0.35)' stroke-width='0.8'/>";
          }
        }
        var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'>" + chips +
          "<g stroke='rgba(255,245,225,0.35)' stroke-linecap='round' transform='translate(0.8 0.8)'>" + d + "</g><g stroke='#140c08' stroke-linecap='round'>" + d + "</g>" +
          (glow ? "<g stroke='#000' stroke-linecap='round'>" + glow + "</g>" : "") + "</svg>";
        css += ".sq.crk.k" + k + ".cv" + v + "::before{background-image:url(\"data:image/svg+xml," + encodeURIComponent(svg).replace(/'/g, "%27") + "\")}";
      }
    }
    /* (cracks no longer drawn on the squares: they hid the pieces) */
  })();

  /* ---- The doomed edge glows: a line around it burns from deep purple
     to white-hot neon over the last moves; at the collapse a white light
     races around the whole shape, then it all falls. ---- */
  var TRAIL_MS = 800, zoomAt = 0;
  /* After the collapse the board zooms in so the new edges fill the screen. */
  function applyZoom() {
    var z = RING > 0 && Date.now() >= zoomAt ? 9 / (9 - 2 * RING) : 1;
    var inset = RING > 0 && Date.now() >= zoomAt ? (100 * RING / 9).toFixed(3) + "%" : "0%";
    var was = boardEl.style.scale ? Number(boardEl.style.scale) : 1;
    boardEl.style.scale = z === 1 ? "" : String(z);
    boardEl.style.clipPath = z === 1 ? "" : "inset(" + inset + ")";
    if (z > was + 0.01 && !reduceMotion) { zoomSlam(z); }
  }
  /* The zoom lands like a hammer: punch in past the mark, bounce back,
     the ground jolts, a shockwave and a deep boom. */
  function zoomSlam(z) {
    boardEl.style.setProperty("--z", z);
    boardEl.classList.remove("zoomSlam"); void boardEl.offsetWidth; boardEl.classList.add("zoomSlam");
    setTimeout(function () {
      boardEl.classList.remove("zoomSlam");
      boardEl.classList.remove("quake", "bigquake"); void boardEl.offsetWidth; boardEl.classList.add("bigquake");
      setTimeout(function () { boardEl.classList.remove("bigquake"); }, 950);
      var w = document.getElementById("zoomWave");
      if (!w) { w = document.createElement("div"); w.id = "zoomWave"; document.body.appendChild(w); }
      var b = boardEl.getBoundingClientRect();
      w.style.left = (b.left + b.width / 2) + "px"; w.style.top = (b.top + b.height / 2) + "px";
      w.classList.remove("go"); void w.offsetWidth; w.classList.add("go");
      if (navigator.vibrate) { try { navigator.vibrate([60, 30, 90]); } catch (e) {} }
      if (soundOn) { var Sx = sfxCtx(); if (Sx) { var t0 = Sx.ctx.currentTime + 0.01;
        tone(Sx, t0, "sine", 90, 30, 1.2, 1, 1, 0.3, 0.7); tone(Sx, t0, "triangle", 55, 35, 0.9, 0.6, 1, 0.3, 0.5);
        hiss(Sx, t0, 0.35, "lowpass", 1200, 150, 0.9, 0.5, 0.3, 0.4); } }
    }, 420);
  }
  function ringPoly(a, b) {
    return [[a + 1, a], [b - 1, a], [b - 1, a + 1], [b, a + 1], [b, b - 1], [b - 1, b - 1], [b - 1, b], [a + 1, b], [a + 1, b - 1], [a, b - 1], [a, a + 1], [a + 1, a + 1]];
  }
  function doomPaths() {
    var R = RING, out = [ringPoly(R, 9 - R), ringPoly(R + 1, 8 - R)];
    if (!PYRE_LIT && PYRE_AT === CRUMBLE_EVERY * (R + 1)) { out.push([[4, 4], [5, 4], [5, 5], [4, 5]]); }
    return out.map(function (pts) { return "M" + pts.map(function (q) { return q[0] + " " + q[1]; }).join(" L") + " Z"; });
  }
  function edgeSvg(id) {
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      el.id = id; el.setAttribute("viewBox", "0 0 9 9"); el.setAttribute("class", "edgeLine");
      boardEl.appendChild(el);
    }
    return el;
  }
  /* While the doom ring glows, redraw the last move's two squares on top
     of it (gold fill + gold/white frame) so it is always easy to see
     what just happened. */
  function renderLastMark(on) {
    var el = document.getElementById("lastMark");
    if (!on || !lastMove || lastMove.fromR == null) { if (el) { el.remove(); } return; }
    el = edgeSvg("lastMark"); el.setAttribute("class", "edgeLine lastMark");
    var sq = [[lastMove.fromR, lastMove.fromC], [lastMove.toR, lastMove.toC]], seenK = {};
    el.innerHTML = sq.filter(function (q) { var k = q + ""; if (q[0] == null || seenK[k]) { return false; } seenK[k] = 1; return true; })
      .map(function (q) {
        return "<rect class='lmFill' x='" + q[1] + "' y='" + q[0] + "' width='1' height='1'/>" +
          "<rect class='lmLine' x='" + (q[1] + 0.05) + "' y='" + (q[0] + 0.05) + "' width='0.9' height='0.9' rx='0.06'/>";
      }).join("");
  }
  function renderEdgeGlow() {
    var left = crumbleLeft(ply), on = RING < MAX_RING && !setupMode && left > 0 && left <= 10;
    renderLastMark(false); /* now drawn on the squares, under the pieces */
    var el = document.getElementById("edgeGlow");
    if (!on) { if (el) { el.remove(); } return; }
    el = edgeSvg("edgeGlow");
    var stage = Math.max(1, Math.min(5, Math.ceil((11 - left) / 2))), key = stage + ":" + RING + ":" + PYRE_LIT;
    if (el.getAttribute("data-k") === key) { return; }
    el.setAttribute("data-k", key);
    el.setAttribute("class", "edgeLine g" + stage);
    el.innerHTML = "<defs><filter id='egBlur' x='-20%' y='-20%' width='140%' height='140%'><feGaussianBlur stdDeviation='0.07'/></filter></defs>" +
      doomPaths().map(function (d) {
        return "<path class='halo' d='" + d + "'/><path class='core' d='" + d + "'/>" +
          (stage >= 2 ? "<path class='spark' pathLength='100' d='" + d + "'/><path class='spark s2' pathLength='100' d='" + d + "'/>" : "");
      }).join("");
  }
  function edgeTrail() {
    var old = document.getElementById("edgeGlow"); if (old) { old.remove(); }
    var el = edgeSvg("edgeTrail");
    el.setAttribute("class", "edgeLine trail");
    RING--; var ds = doomPaths(); RING++;
    el.innerHTML = ds.map(function (d) { return "<path class='base' d='" + d + "'/><path class='run' pathLength='100' d='" + d + "'/>"; }).join("");
    setTimeout(function () { el.classList.add("burst"); }, TRAIL_MS - 120);
    setTimeout(function () { el.remove(); }, TRAIL_MS + 500);
  }

  /* ---- The Spyre: a pillar of violet light rising from the pyre, so
     everyone can see where the Empress must be thrown. ---- */
  var pillarEl = null, pillarRun = false, SPYRE_VFX = true;
  function pillarFollow() {
    var show = PYRE_LIT && Date.now() >= pyreRevealAt && !setupMode;
    if (!pillarEl) {
      pillarEl = document.createElement("div"); pillarEl.id = "pillar"; pillarEl.setAttribute("aria-hidden", "true");
      pillarEl.innerHTML = "<i class='pg'></i><i class='pc'></i><i class='ps'></i>";
      document.body.appendChild(pillarEl);
    }
    /* Spyre VFX (Dec 24): beam, smoke, sparks, pit and pulsing light on
       canvases (js/spyre-vfx.js). It replaces the old pillar, board light
       and volcano hole; the lightning (spyreStrike) is unchanged. */
    var vfxOn = SPYRE_VFX && typeof SpyreVFX !== "undefined";
    boardEl.classList.toggle("vfxSpyre", show && vfxOn);
    pillarEl.hidden = !show || vfxOn;
    if (show && vfxOn) {
      SpyreVFX.frame({ board: boardEl, still: reduceMotion, open: function (r, c) { return !drop(r, c) || (r === 4 && c === 4); } });
    } else if (vfxOn) { SpyreVFX.hide(); }
    var lightEl = document.getElementById("spyreLight");
    if (!lightEl) { lightEl = document.createElement("div"); lightEl.id = "spyreLight"; lightEl.setAttribute("aria-hidden", "true");
      lightEl.innerHTML = "<i class='dark'></i><i class='ember'></i><i class='glow'></i>"; boardEl.appendChild(lightEl); }
    lightEl.hidden = !show || vfxOn;
    if (!show) { pillarRun = false; return; }
    var b = squareEls[4][4].btn.getBoundingClientRect();
    var w = b.width * 0.9, cx = b.left + b.width / 2, cy = b.top + b.height * 0.55;
    pillarEl.style.left = (cx - w / 2) + "px"; pillarEl.style.width = w + "px";
    pillarEl.style.top = "0px"; pillarEl.style.height = Math.max(0, cy) + "px";
    if (!pillarRun) { pillarRun = true; }
    requestAnimationFrame(pillarFollow);
  }
  function pillarKick() { if (!pillarRun) { pillarFollow(); } }

  /* Violet wisps rising out of the Spyre. */
  function spyreWisps() {
    if (reduceMotion || !squareEls[4]) { return; }
    fxStart();
    var c = tileCenter(4, 4);
    for (var i = 0; i < 46; i++) {
      fxParts.push({ wait: Math.random() * 600, x: c.x + (Math.random() - 0.5) * c.w * 0.6, y: c.y + (Math.random() - 0.3) * c.w * 0.4,
        vx: (Math.random() - 0.5) * 0.5, vy: -(0.6 + Math.random() * 1.8) * devicePixelRatio, r: (1.5 + Math.random() * 3) * devicePixelRatio,
        grow: 0.03 * devicePixelRatio, life: 1, fade: 0.006 + Math.random() * 0.008, ph: Math.random() * 6.3, wisp: true,
        col: Math.random() < 0.3 ? "rgb(255,245,255)" : "rgb(" + Math.round(170 + Math.random() * 60) + "," + Math.round(90 + Math.random() * 90) + ",255)", a: 0.9 });
    }
  }
  /* ---- The collapse and the pyre igniting ---- */
  var pyreRevealAt = 0;
  function tilesNow() {
    var out = [];
    for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) {
      if (inside(r, c) && !isCorner(r, c)) { out.push({ r: r, c: c, bg: (r + c) % 2 ? "#b58863" : "#f0d9b5" }); }
    } }
    return out;
  }
  var fxCanvas = null, fxParts = [], fxRun = false;
  function fxLoop() {
    var g = fxCanvas.getContext("2d");
    g.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    for (var i = fxParts.length - 1; i >= 0; i--) {
      var p = fxParts[i];
      if (p.wait > 0) { if (!p.at) { p.at = performance.now() + p.wait; } if (performance.now() < p.at) { continue; } p.wait = 0; }
      p.x += p.vx; p.y += p.vy; p.r += p.grow; p.life -= p.fade;
      if (p.wisp) { p.ph += 0.07; p.x += Math.sin(p.ph) * 0.9 * devicePixelRatio; p.vy *= 0.995; }
      else if (p.ember) { p.vy += 0.12; p.vx *= 0.98; } else { p.vx *= 0.97; p.vy *= 0.97; }
      if (p.life <= 0) { fxParts.splice(i, 1); continue; }
      g.globalAlpha = p.life * p.a; g.fillStyle = p.col;
      g.shadowBlur = p.ember || p.wisp ? (p.wisp ? 12 : 8) * devicePixelRatio : 0; g.shadowColor = "rgba(170,80,255,0.95)";
      g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.fill();
    }
    if (fxParts.length) { requestAnimationFrame(fxLoop); }
    else { fxRun = false; g.clearRect(0, 0, fxCanvas.width, fxCanvas.height); fxCanvas.hidden = true; }
  }
  function fxStart() {
    if (!fxCanvas) {
      fxCanvas = document.createElement("canvas"); fxCanvas.id = "fxCanvas"; document.body.appendChild(fxCanvas);
    }
    fxCanvas.hidden = false;
    fxCanvas.width = innerWidth * devicePixelRatio; fxCanvas.height = innerHeight * devicePixelRatio;
    if (!fxRun) { fxRun = true; requestAnimationFrame(fxLoop); }
  }
  function tileCenter(r, c) {
    var b = squareEls[r][c].btn.getBoundingClientRect();
    return { x: (b.left + b.width / 2) * devicePixelRatio, y: (b.top + b.height / 2) * devicePixelRatio, w: b.width * devicePixelRatio };
  }
  /* Fat Foot: the stomped tile cracks into four shards that drop away into the dark. */
  function holeFx(t) {
    var S = boardEl.clientWidth / 9, mx = 35 + Math.random() * 30, my = 35 + Math.random() * 30, ex = 20 + Math.random() * 60, ey = 20 + Math.random() * 60;
    var bg = (t.r + t.c) % 2 ? "#b58863" : "#f0d9b5";
    ["polygon(0 0, " + ex + "% 0, " + mx + "% " + my + "%, 0 " + ey + "%)",
     "polygon(" + ex + "% 0, 100% 0, 100% " + (100 - ey) + "%, " + mx + "% " + my + "%)",
     "polygon(100% " + (100 - ey) + "%, 100% 100%, " + (100 - ex) + "% 100%, " + mx + "% " + my + "%)",
     "polygon(0 " + ey + "%, " + mx + "% " + my + "%, " + (100 - ex) + "% 100%, 0 100%)"].forEach(function (poly, j) {
      var d = document.createElement("div");
      d.className = "fallShard";
      d.style.left = (t.c * S) + "px"; d.style.top = (t.r * S) + "px"; d.style.width = d.style.height = S + "px";
      d.style.backgroundColor = bg; d.style.clipPath = poly;
      d.style.setProperty("--dx", ((Math.random() - 0.5) * 30) + "%");
      d.style.setProperty("--rot", ((Math.random() - 0.5) * 120) + "deg");
      d.style.animationDelay = (90 + j * 40 + Math.random() * 30) + "ms";
      boardEl.appendChild(d);
      setTimeout(function () { d.remove(); }, 1700);
    });
  }
  function collapseFx(old) {
    if (reduceMotion) { return; }
    var S = boardEl.clientWidth / 9, gone = old.filter(function (t) { return !inside(t.r, t.c) || isCorner(t.r, t.c); });
    gone = gone.filter(function (t) { return !(t.r === 4 && t.c === 4); });
    gone.forEach(function (t) { t.ang = Math.atan2(t.r - 4, t.c - 4); });
    gone.sort(function (a, b) { return a.ang - b.ang; });
    fxStart();
    edgeTrail();
    if (soundOn) { var Sz = sfxCtx(); if (Sz) { var tz = Sz.ctx.currentTime + 0.02;
      tone(Sz, tz, "sawtooth", 220, 1760, TRAIL_MS / 1000, 0.12, 1, 0.3, 0.4); hiss(Sz, tz, TRAIL_MS / 1000, "highpass", 3000, 9000, 0.25, 0.3, 0.2, 0.3); } }
    setTimeout(function () {
      boardEl.classList.remove("quake", "bigquake"); void boardEl.offsetWidth; boardEl.classList.add("bigquake");
      setTimeout(function () { boardEl.classList.remove("bigquake"); }, 950);
    }, TRAIL_MS);
    gone.forEach(function (t, i) {
      /* Each tile breaks into shards along its cracks, and they tumble away. */
      var mx = 30 + Math.random() * 40, my = 30 + Math.random() * 40, ex = Math.random() * 100, ey = Math.random() * 100;
      var shards = [
        "polygon(0 0, " + ex + "% 0, " + mx + "% " + my + "%, 0 " + ey + "%)",
        "polygon(" + ex + "% 0, 100% 0, 100% " + (100 - ey) + "%, " + mx + "% " + my + "%)",
        "polygon(100% " + (100 - ey) + "%, 100% 100%, " + (100 - ex) + "% 100%, " + mx + "% " + my + "%)",
        "polygon(0 " + ey + "%, " + mx + "% " + my + "%, " + (100 - ex) + "% 100%, 0 100%)"];
      var crackImg = getComputedStyle(squareEls[t.r][t.c].btn, "::before").backgroundImage;
      shards.forEach(function (poly, j) {
        var d = document.createElement("div");
        d.className = "fallShard";
        d.style.left = (t.c * S) + "px"; d.style.top = (t.r * S) + "px"; d.style.width = d.style.height = S + "px";
        d.style.backgroundColor = t.bg;
        if (crackImg && crackImg !== "none") { d.style.backgroundImage = crackImg; }
        d.style.clipPath = poly;
        d.style.setProperty("--dx", ((t.c - 4) * 6 + (Math.random() - 0.5) * 40) + "%");
        d.style.setProperty("--rot", ((Math.random() - 0.5) * 140) + "deg");
        d.style.animationDelay = (TRAIL_MS + i * 22 + j * 45 + Math.random() * 40) + "ms";
        boardEl.appendChild(d);
        setTimeout(function () { d.remove(); }, TRAIL_MS + 1500 + i * 22);
      });
      var cxy = tileCenter(t.r, t.c);
      for (var k = 0; k < 12; k++) {
        var shade = Math.round(120 + Math.random() * 50);
        fxParts.push({ wait: TRAIL_MS + i * 22 + 80, x: cxy.x + (Math.random() - 0.5) * cxy.w, y: cxy.y + (Math.random() - 0.2) * cxy.w * 0.6,
          vx: (Math.random() - 0.5) * 1.6, vy: -0.3 - Math.random() * 1.1, r: (1.5 + Math.random() * 3.5) * devicePixelRatio,
          grow: 0.22 * devicePixelRatio, life: 1, fade: 0.008 + Math.random() * 0.008,
          col: "rgb(" + (shade + 20) + "," + shade + "," + (shade - 30) + ")", a: 0.75 });
      }
    });
    if (soundOn) { var Sx = sfxCtx(); if (Sx) { var t0 = Sx.ctx.currentTime + 0.02 + TRAIL_MS / 1000;
      tone(Sx, t0, "sine", 60, 28, 2.0, 0.9, 1, 0.3, 0.6); hiss(Sx, t0, 1.8, "lowpass", 600, 80, 0.7, 0.7, 0.3, 0.5);
      hiss(Sx, t0, 0.5, "bandpass", 1800, 400, 0.8, 0.4, 0.3, 0.3); } }
    /* Then, once the dust settles, the pyre bursts alight. */
    zoomAt = Date.now() + TRAIL_MS + 1000;
    setTimeout(applyZoom, TRAIL_MS + 1000);
    pyreRevealAt = Date.now() + TRAIL_MS + 1700;
    setTimeout(igniteFx, TRAIL_MS + 1700);
  }
  function igniteFx() {
    render(statusEl.textContent, hintEl.textContent);
    var fl = document.getElementById("igniteFlash");
    if (!fl) { fl = document.createElement("div"); fl.id = "igniteFlash"; document.body.appendChild(fl); }
    fl.classList.remove("go"); void fl.offsetWidth; fl.classList.add("go");
    if (!winnerOf(board)) {
      setTimeout(function () { callout("spyre", "Cast the Empress into the Spyre!", timedMode && !clockMins ? "The war begins. " + END_CLOCK_MIN + " minutes each, +3s a move." : "The war begins."); }, 700);
    }
    setTimeout(function () { pillarKick(); if (pillarEl) { pillarEl.classList.remove("rise"); void pillarEl.offsetWidth; pillarEl.classList.add("rise"); } }, 0);
    var pf = document.getElementById("pyreFx");
    if (pf) { pf.classList.remove("igniting"); void pf.offsetWidth; pf.classList.add("igniting"); }
    boardEl.classList.remove("quake"); void boardEl.offsetWidth; boardEl.classList.add("quake");
    setTimeout(function () { boardEl.classList.remove("quake"); }, 340);
    fxStart();
    var c = tileCenter(4, 4);
    for (var i = 0; i < 70; i++) {
      var ang = Math.random() * Math.PI * 2, sp = (1.5 + Math.random() * 6) * devicePixelRatio;
      fxParts.push({ wait: 0, x: c.x, y: c.y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 2, r: (1.5 + Math.random() * 2.5) * devicePixelRatio,
        grow: 0, life: 1, fade: 0.012 + Math.random() * 0.02, col: "rgb(" + Math.round(190 + Math.random() * 65) + "," + Math.round(110 + Math.random() * 120) + ",255)", a: 1, ember: true });
    }
    if (soundOn) { var Sx = sfxCtx(); if (Sx) { var t0 = Sx.ctx.currentTime + 0.02; tone(Sx, t0, "sine", 120, 40, 0.8, 0.8, 1, 0.3, 0.5); burnSound(Sx, t0); } }
  }
  function playFx(fx) {
    if (fx && fx.hole && !reduceMotion) { holeFx(fx.hole); }
    if (fx && fx.heavy && !reduceMotion) {
      /* Heavy Shove impact: the ground shakes and dust bursts under the shoved row */
      setTimeout(function () {
        boardEl.classList.remove("quake", "bigquake", "heavyquake"); void boardEl.offsetWidth; boardEl.classList.add("heavyquake");
        setTimeout(function () { boardEl.classList.remove("heavyquake"); }, 560);
        var Sq = boardEl.clientWidth / 9;
        fx.heavy.line.forEach(function (q, n) {
          if (q.r < 0 || q.r > 8 || q.c < 0 || q.c > 8) { return; }
          for (var i = 0; i < 14; i++) {
            var pf = document.createElement("i"); pf.className = "fxDust";
            var a = Math.random() * Math.PI * 2, d = Sq * (0.3 + Math.random() * 0.45);
            pf.style.left = ((q.c + 0.5) * Sq + Math.cos(a) * Sq * 0.15) + "px"; pf.style.top = ((q.r + 0.85) * Sq) + "px";
            pf.style.setProperty("--x", (Math.cos(a) * d).toFixed(0) + "px"); pf.style.setProperty("--y", (-Math.abs(Math.sin(a)) * d * 0.6).toFixed(0) + "px");
            pf.style.setProperty("--s", (0.6 + Math.random() * 0.8).toFixed(2));
            pf.style.animationDelay = (n * 60 + Math.random() * 80) + "ms";
            boardEl.appendChild(pf); setTimeout(function (x) { return function () { x.remove(); }; }(pf), 1100);
          }
        });
      }, fx.heavy.at);
    }
    if (reduceMotion || !fx) { return; }
    var S = boardEl.clientWidth / 9;
    fx.slides.forEach(function (sl) {
      var el = squareEls[sl.r2][sl.c2].piece;
      if (!el || !el.firstChild) { return; }
      el.classList.add("anim");
      el.style.transition = "none";
      el.style.transform = "translate(" + ((sl.c1 - sl.c2) * S) + "px," + ((sl.r1 - sl.r2) * S) + "px)";
      void el.offsetWidth;
      if (sl.windup) {
        /* heave: lean back a third of a square, hold, then drive through */
        var bx = (sl.c1 - sl.c2) * S, by = (sl.r1 - sl.r2) * S, len = Math.max(1, Math.hypot(bx, by));
        el.style.transition = "transform " + (HEAVY_HIT - 30) + "ms cubic-bezier(.3,.0,.4,1)";
        el.style.transform = "translate(" + (bx + bx / len * S * 0.32) + "px," + (by + by / len * S * 0.32) + "px) scale(1.08)";
        setTimeout(function () {
          el.style.transition = "transform 300ms cubic-bezier(.5,0,.25,1)";
          el.style.transform = "";
        }, HEAVY_HIT - 30);
        setTimeout(function () { el.style.transition = ""; el.classList.remove("anim"); }, HEAVY_HIT + 340);
        return;
      }
      var sdur = sl.dur || 190;
      el.style.transition = "transform " + sdur + "ms " + (sl.dur ? "cubic-bezier(.15,.75,.3,1)" : "cubic-bezier(.3,.7,.4,1)") + " " + sl.delay + "ms";
      el.style.transform = "";
      setTimeout(function () { el.style.transition = ""; el.classList.remove("anim"); }, sdur + 70 + sl.delay);
    });
    if (fx.recall) { recallFx(fx.recall, S); }
    if (fx.raise) { raiseFx(fx.raise, S); }
    (fx.beams || []).forEach(function (bm) {
      if (bm.p) {
        var g = document.createElement("div");
        g.className = "fxGhost beamOut";
        g.style.left = (bm.c1 * S) + "px"; g.style.top = (bm.r1 * S) + "px";
        g.style.width = g.style.height = S + "px";
        g.innerHTML = '<span class="piece ' + bm.p.color + " " + bm.p.type + '">' + pieceSvg(bm.p.type) + "</span>";
        boardEl.appendChild(g);
        setTimeout(function () { g.remove(); }, 320);
      }
      var el = squareEls[bm.r2][bm.c2].piece;
      if (el && el.firstChild) {
        el.classList.remove("beamIn"); void el.offsetWidth; el.classList.add("beamIn");
        setTimeout(function () { el.classList.remove("beamIn"); }, 620);
      }
    });
    fx.falls.forEach(function (f) {
      if (!f.p) { return; }
      if (f.burn) { burnFx(f, S); return; }
      var g = document.createElement("div");
      g.className = "fxGhost";
      g.style.left = (f.c * S) + "px"; g.style.top = (f.r * S) + "px";
      g.style.width = g.style.height = S + "px";
      g.innerHTML = '<span class="piece ' + f.p.color + " " + f.p.type + '">' + pieceSvg(f.p.type) + "</span>";
      boardEl.appendChild(g);
      void g.offsetWidth;
      g.style.transition = "transform 520ms cubic-bezier(.5,0,.9,.6) " + f.delay + "ms, opacity 520ms ease-in " + f.delay + "ms";
      g.style.transform = "translate(" + (f.dc * S * 0.9) + "px," + (f.dr * S * 0.9 + S * 0.35) + "px) scale(0.25) rotate(" + (f.dc >= 0 ? 35 : -35) + "deg)";
      g.style.opacity = "0";
      setTimeout(function () { g.remove(); }, 600 + f.delay);
    });
    if (fx.zap) { mageZap(fx.zap); }
    if (fx.spell) {
      /* Spell Break: a white burst on the freed piece and a small callout. */
      var sb = document.createElement("div"); sb.className = "spellBurst";
      var Ssp = boardEl.clientWidth / 9;
      sb.style.left = (fx.spell.c * Ssp) + "px"; sb.style.top = (fx.spell.r * Ssp) + "px"; sb.style.width = sb.style.height = Ssp + "px";
      if (boardEl.classList.contains("flipped")) { sb.style.left = ((8 - fx.spell.c) * Ssp) + "px"; sb.style.top = ((8 - fx.spell.r) * Ssp) + "px"; }
      boardEl.appendChild(sb); setTimeout(function () { sb.remove(); }, 1100);
      callout("recall", "Cleansed!", "", true);
    }
    if (fx.arrow) {
      /* The arrow flies straight along the shot line. */
      var A = fx.arrow, dur = arrowTime(A);
      /* Light up each square it crosses, as it crosses it. */
      (function () {
        var sr = Math.sign(A.r2 - A.r1), sc = Math.sign(A.c2 - A.c1);
        var n = Math.max(Math.abs(A.r2 - A.r1), Math.abs(A.c2 - A.c1));
        /* Light the empty squares it flies over, not the target's square:
           the flash sits on top and made the hit piece blink. */
        for (var k = 1; k < n; k++) {
          (function (k) {
            setTimeout(function () {
              var d = document.createElement("div");
              d.className = "fxLit" + (A.fire && k >= Math.max(Math.abs(4 - A.r1), Math.abs(4 - A.c1)) ? " fire" : "");
              d.style.left = ((A.c1 + sc * k) * S) + "px"; d.style.top = ((A.r1 + sr * k) * S) + "px";
              d.style.width = d.style.height = S + "px";
              boardEl.appendChild(d);
              setTimeout(function () { d.remove(); }, 700);
            }, dur * (k - 0.5) / n);
          })(k);
        }
      })();
      var p0 = { x: (A.c1 + 0.5) * S, y: (A.r1 + 0.5) * S };
      var p2 = { x: (A.c2 + 0.5) * S, y: (A.r2 + 0.5) * S };
      var p1 = arcControl(p0, p2);
      var ar = document.createElement("div");
      ar.className = "fxArrow" + (A.friendly ? " push" : "");
      ar.innerHTML = A.friendly
        ? '<svg viewBox="0 0 40 12"><path d="M3 6 H33" stroke="#0e3a52" stroke-width="3.6"/><path d="M3 6 H33" stroke="#8fe0ff" stroke-width="1.8"/>' +
          '<rect x="32.5" y="0.6" width="5" height="10.8" rx="1" fill="#8fe0ff" stroke="#0e3a52" stroke-width="1.3"/>' +
          '<path d="M3 6 L7 1.5 M3 6 L7 10.5 M7 6 L11 1.5 M7 6 L11 10.5" stroke="#0e3a52" stroke-width="1.8"/></svg>'
        : '<svg viewBox="0 0 40 12"><path d="M3 6 H29" stroke="#000" stroke-width="2.6"/>' +
          '<path d="M28 1 L39 6 L28 11 Z" fill="#000"/><path d="M3 6 L7 1.5 M3 6 L7 10.5 M7 6 L11 1.5 M7 6 L11 10.5" stroke="#000" stroke-width="1.8"/></svg>';
      var w = S * 0.9, h = S * 0.27;
      ar.style.width = w + "px"; ar.style.height = h + "px";
      boardEl.appendChild(ar);
      var t0 = null, lit = false;
      /* Spyre fire: when the arrow crosses the open Spyre it bursts into purple flame */
      var nSq = Math.max(Math.abs(A.r2 - A.r1), Math.abs(A.c2 - A.c1)), fireAt = A.fire ? Math.max(Math.abs(4 - A.r1), Math.abs(4 - A.c1)) / nSq : 2;
      function step(ts) {
        if (t0 === null) { t0 = ts; }
        var t = Math.min(1, (ts - t0) / dur), u = 1 - t;
        if (!lit && t >= fireAt) {
          lit = true; ar.classList.add("spyreFire");
          ar.innerHTML = '<svg viewBox="0 0 40 12"><path d="M3 6 H29" stroke="#4a0f9e" stroke-width="3.8"/><path d="M3 6 H29" stroke="#f0dcff" stroke-width="1.4"/>' +
            '<path d="M27 0.5 L39.5 6 L27 11.5 Z" fill="#8f3dff" stroke="#f0dcff" stroke-width="1"/><path d="M3 6 L7 1.5 M3 6 L7 10.5 M7 6 L11 1.5 M7 6 L11 10.5" stroke="#b77bff" stroke-width="2"/></svg>';
          var burst = document.createElement("div"); burst.className = "fxSpyreBurst";
          burst.style.left = (4 * S) + "px"; burst.style.top = (4 * S) + "px"; burst.style.width = burst.style.height = S + "px";
          boardEl.appendChild(burst); setTimeout(function () { burst.remove(); }, 700);
          if (soundOn) { var SF = sfxCtx(); if (SF) { hiss(SF, SF.ctx.currentTime, 0.35, "bandpass", 700, 4200, 1.3, 0.3, 0.5); tone(SF, SF.ctx.currentTime, "sawtooth", 140, 420, 0.3, 0.05, 0.7, 0.4); } }
        }
        var x = u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x;
        var y = u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y;
        var dx = 2 * u * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
        var dy = 2 * u * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
        var ang = Math.atan2(dy, dx);
        ar.style.transform = "translate(" + (x - w / 2) + "px," + (y - h / 2) + "px) rotate(" +
          (ang * 180 / Math.PI) + "deg)";
        /* Fading trail behind the arrow. */
        var tr = document.createElement("div");
        tr.className = "fxTrail" + (A.friendly ? " push" : "") + (lit ? " fire" : "");
        var tl = w * 0.55;
        tr.style.width = tl + "px";
        tr.style.transform = "translate(" + (x - Math.cos(ang) * w * 0.42 - tl / 2) + "px," + (y - Math.sin(ang) * w * 0.42 - 1.5) + "px) rotate(" + (ang * 180 / Math.PI) + "deg)";
        boardEl.appendChild(tr);
        setTimeout(function () { tr.remove(); }, 450);
        if (t < 1) { requestAnimationFrame(step); } else {
          ar.remove();
          /* Shield block (Dec 23): the arrow hits the Templar's shield: a white flash and his laugh */
          if (A.blocked) {
            var fl = document.createElement("div"); fl.className = "fxShieldFlash";
            fl.style.left = (A.c2 * S) + "px"; fl.style.top = (A.r2 * S) + "px"; fl.style.width = fl.style.height = S + "px";
            boardEl.appendChild(fl); setTimeout(function () { fl.remove(); }, 650);
            voice("shield");
          }
        }
      }
      requestAnimationFrame(step);
    }
  }

  /* ---- drag and drop ----
     Press a piece and drag it to a square: it does exactly what tapping
     the piece and then that square would do (the icon pop-up still
     appears when a square has two options). A press that doesn't move is
     an ordinary tap. */
  var drag = null;
  function squareAt(x, y) {
    var el = document.elementFromPoint(x, y);
    var cell = el && el.closest ? el.closest("#board .sq") : null;
    return cell ? { r: Number(cell.getAttribute("data-r")), c: Number(cell.getAttribute("data-c")), el: cell } : null;
  }
  /* ---- Planning marks, like chess.com: right-drag from one square to
     another draws an arrow (L-shaped for L jumps); right-click a square to
     circle it. Doing the same again removes it. A left click clears all. */
  var plans = [], planFrom = null;
  var planLayer = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  planLayer.id = "planLayer"; planLayer.setAttribute("aria-hidden", "true");
  boardEl.appendChild(planLayer);
  function sqCenter(r, c) {
    var el = boardEl.querySelector('.sq[data-r="' + r + '"][data-c="' + c + '"]');
    var b = boardEl.getBoundingClientRect(), q = el.getBoundingClientRect();
    return { x: q.left - b.left + q.width / 2, y: q.top - b.top + q.height / 2, s: q.width };
  }
  function drawPlans() {
    var b = boardEl.getBoundingClientRect();
    planLayer.setAttribute("viewBox", "0 0 " + b.width + " " + b.height);
    var out = "";
    plans.forEach(function (m) {
      var A = sqCenter(m.r1, m.c1), s = A.s;
      if (m.r2 === undefined) {
        out += '<circle cx="' + A.x + '" cy="' + A.y + '" r="' + (s * 0.44) + '" fill="none" stroke="rgba(235,97,80,0.85)" stroke-width="' + (s * 0.08) + '"/>';
        return;
      }
      var B = sqCenter(m.r2, m.c2), pts = [A];
      var dr = Math.abs(m.r2 - m.r1), dc = Math.abs(m.c2 - m.c1);
      if ((dr === 2 && dc === 1) || (dr === 1 && dc === 2)) {
        /* L jump: go the long way first, then turn. */
        var C = dr === 2 ? sqCenter(m.r2, m.c1) : sqCenter(m.r1, m.c2);
        pts.push(C);
      }
      pts.push(B);
      var w = s * 0.2, head = s * 0.42, last = pts[pts.length - 1], prev = pts[pts.length - 2];
      var ang = Math.atan2(last.y - prev.y, last.x - prev.x);
      var tip = { x: last.x, y: last.y }, base = { x: last.x - Math.cos(ang) * head, y: last.y - Math.sin(ang) * head };
      var start = pts[0], second = pts[1];
      var a0 = Math.atan2(second.y - start.y, second.x - start.x);
      var line = [{ x: start.x + Math.cos(a0) * s * 0.28, y: start.y + Math.sin(a0) * s * 0.28 }].concat(pts.slice(1, -1)).concat([base]);
      out += '<polyline points="' + line.map(function (p) { return p.x + "," + p.y; }).join(" ") +
        '" fill="none" stroke="rgba(255,170,0,0.8)" stroke-width="' + w + '" stroke-linejoin="miter"/>';
      var px = Math.cos(ang + Math.PI / 2) * head * 0.6, py = Math.sin(ang + Math.PI / 2) * head * 0.6;
      out += '<polygon points="' + tip.x + "," + tip.y + " " + (base.x + px) + "," + (base.y + py) + " " + (base.x - px) + "," + (base.y - py) +
        '" fill="rgba(255,170,0,0.8)"/>';
    });
    planLayer.innerHTML = out;
  }
  function togglePlan(m) {
    for (var i = 0; i < plans.length; i++) {
      var q = plans[i];
      if (q.r1 === m.r1 && q.c1 === m.c1 && q.r2 === m.r2 && q.c2 === m.c2) { plans.splice(i, 1); drawPlans(); return; }
    }
    plans.push(m); drawPlans();
  }
  boardEl.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  boardEl.addEventListener("pointerdown", function (e) {
    if (e.button === 2) {
      var at = squareAt(e.clientX, e.clientY);
      planFrom = at ? { r: at.r, c: at.c } : null;
      e.preventDefault();
    } else if (e.button === 0 && plans.length) {
      plans = []; drawPlans();
    }
  });
  window.addEventListener("pointerup", function (e) {
    if (e.button !== 2 || !planFrom) { return; }
    var at = squareAt(e.clientX, e.clientY);
    if (at) {
      if (at.r === planFrom.r && at.c === planFrom.c) { togglePlan({ r1: at.r, c1: at.c }); }
      else { togglePlan({ r1: planFrom.r, c1: planFrom.c, r2: at.r, c2: at.c }); }
    }
    planFrom = null;
  });
  window.addEventListener("resize", drawPlans);
  boardEl.addEventListener("pointerdown", function (e) {
    if (e.button !== 0) { return; } /* right button draws plans */
    if (setupMode || viewIndex !== null || gameOver || pendingChoice) { return; }
    if (inputLocked()) { return; }
    var at = squareAt(e.clientX, e.clientY);
    if (!at) { return; }
    var p = board[at.r][at.c];
    if (!p || p.color !== turn || p.type === "queen") { return; }
    drag = { r: at.r, c: at.c, x: e.clientX, y: e.clientY, on: false, id: e.pointerId, hover: null };
  });
  window.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) { return; }
    if (!drag.on) {
      if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) < 8) { return; }
      drag.on = true;
      if (!(selected && selected.r === drag.r && selected.c === drag.c)) { select(drag.r, drag.c); }
      var src = squareEls[drag.r][drag.c];
      var size = src.btn.getBoundingClientRect().width;
      drag.ghost = document.createElement("div");
      drag.ghost.className = "dragGhost";
      drag.ghost.style.width = drag.ghost.style.height = size + "px";
      drag.ghost.innerHTML = src.piece.outerHTML;
      document.body.appendChild(drag.ghost);
      src.piece.style.opacity = "0.25";
    }
    drag.ghost.style.left = e.clientX + "px";
    drag.ghost.style.top = e.clientY + "px";
    var at = squareAt(e.clientX, e.clientY);
    var hel = at ? at.el : null;
    if (drag.hover !== hel) {
      if (drag.hover) { drag.hover.classList.remove("dragOver"); }
      if (hel) { hel.classList.add("dragOver"); }
      drag.hover = hel;
    }
  });
  function endDrag(e, cancel) {
    if (!drag || (e && e.pointerId !== drag.id)) { return; }
    var d = drag; drag = null;
    if (!d.on) { return; } /* plain tap: the click handler takes it */
    suppressClick = true;
    setTimeout(function () { suppressClick = false; }, 400);
    if (d.ghost) { d.ghost.remove(); }
    if (d.hover) { d.hover.classList.remove("dragOver"); }
    squareEls[d.r][d.c].piece.style.opacity = "";
    if (cancel) { return; }
    var at = e ? squareAt(e.clientX, e.clientY) : null;
    if (!at || (at.r === d.r && at.c === d.c)) { return; } /* dropped back: stays selected */
    onBoardTap(at.r, at.c);
  }
  window.addEventListener("pointerup", function (e) { endDrag(e, false); });
  window.addEventListener("pointercancel", function (e) { endDrag(e, true); });

  choiceEl.addEventListener("click", function (event) {
    event.stopPropagation();
    var btn = event.target.closest("button");
    if (!btn || !pendingChoice) { return; }
    var opt = pendingChoice.opts[Number(btn.getAttribute("data-i"))];
    pendingChoice = null;
    if (btn.classList.contains("choiceCancel")) { /* cancel the whole move: nothing selected, pick again */
      selected = null; selectedMoves = []; leapTargets = []; leapArm = null; cardAt = null; render(colorName(turn) + " to move", "Cancelled."); return;
    }
    if (!opt) { return; }
    if (opt.move) { doMove(opt.move); return; }
    if (opt.select) { select(opt.select.r, opt.select.c); return; }
  });

  function newGameButton() {
    if (online && online.ready) { onlineSend({ t: "reset" }); }
    reset();
  }
  document.getElementById("restart").addEventListener("click", newGameButton);
  document.getElementById("overAgain").addEventListener("click", newGameButton);
  document.getElementById("overReview").addEventListener("click", function () {
    overDismissed = true; render();
  });
  /* Toolbar restart: a second tap within 2.5 s confirms, so a stray tap
     never wipes a game. */
  var restartBtn = document.getElementById("restartBtn"), restartArmed = null;
  var RESTART_ICON = restartBtn.innerHTML;
  var FLAG_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4M6 4h11l-2.5 4L17 12H6" /></svg><span>Forfeit</span>';
  /* Online there's no restart: the bottom button becomes Forfeit. */
  function updateRestartBtn() {
    var on = !!(online && online.ready);
    restartBtn.innerHTML = on ? FLAG_ICON : RESTART_ICON;
    restartBtn.setAttribute("aria-label", on ? "Forfeit" : "Restart");
    document.getElementById("restart").hidden = on;
  }
  function forfeitGame(who) {
    gameOver = true; moveSeq++; goLive();
    var winner = opponent(who);
    countGame(winner);
    if (soundOn) { var S = sfxCtx(); if (S) { endTheme(S, S.ctx.currentTime + 0.1); } }
    render(sideWins(winner), colorName(who) + " forfeited.");
  }
  restartBtn.addEventListener("click", function () {
    var label = restartBtn.querySelector("span");
    if (online && online.ready) {
      if (gameOver) { return; }
      if (!restartArmed) {
        label.textContent = "Sure?";
        restartArmed = setTimeout(function () { restartArmed = null; label.textContent = "Forfeit"; }, 2500);
        return;
      }
      clearTimeout(restartArmed); restartArmed = null; label.textContent = "Forfeit";
      onlineSend({ t: "forfeit" });
      forfeitGame(online.myColor);
      chatAdd("", passNames[online.myColor] + " forfeited.");
      return;
    }
    if (restartArmed || !undoStack.length || gameOver) {
      clearTimeout(restartArmed); restartArmed = null; label.textContent = "Restart";
      goLive(); reset(); return;
    }
    label.textContent = "Sure?";
    restartArmed = setTimeout(function () { restartArmed = null; label.textContent = "Restart"; }, 2500);
  });
  document.getElementById("navFirst").addEventListener("click", function () { showView(0); });
  document.getElementById("navPrev").addEventListener("click", function () {
    showView((viewIndex === null ? histLen() : viewIndex) - 1);
  });
  document.getElementById("navNext").addEventListener("click", function () {
    if (viewIndex !== null) { showView(viewIndex + 1); }
  });
  document.getElementById("navLast").addEventListener("click", goLive);
  document.addEventListener("keydown", function (e) {
    if (setupMode || !howtoEl.hidden) { return; }
    if (e.key === "ArrowLeft") { document.getElementById("navPrev").click(); }
    else if (e.key === "ArrowRight") { document.getElementById("navNext").click(); }
  });
  movesPanelEl.addEventListener("click", function (e) {
    var el = e.target.closest(".mv");
    if (el && !setupMode) { showView(Number(el.getAttribute("data-k"))); }
  });
  document.getElementById("clockBtn").addEventListener("click", function () {
    clockMins = CLOCK_STEPS[(CLOCK_STEPS.indexOf(clockMins) + 1) % CLOCK_STEPS.length];
    this.textContent = clockMins ? "Clock: " + clockMins + " min" : "Clock: off";
    resetClock();
    render();
  });
  setInterval(function () { if (clockOn()) { tickClock(); if (!setupMode) { render(); } } }, 250);
  document.getElementById("movesBtn").addEventListener("click", function () {
    movesPanelEl.hidden = !movesPanelEl.hidden;
    renderLog();
  });
  document.getElementById("undo").addEventListener("click", undo);
  /* Tapping anywhere outside the choice pop-up closes it. */
  document.addEventListener("pointerdown", function (e) {
    if (!pendingChoice) { return; }
    if (e.target.closest && (e.target.closest("#choice") || e.target.closest("#board"))) { return; }
    pendingChoice = null; selected = null; selectedMoves = [];
    render(colorName(turn) + " to move", "Choice cancelled.");
  });
  /* Brain module: the computer's learned knowledge is a small JSON file
     ({"name": "...", "weights": [22 numbers]}). Load one from the menu;
     it is remembered on this device. The game code never changes. */
  var BUILTIN_W = EVAL_W.slice(), brainName = "built-in";
  var brainBtn = document.getElementById("brainBtn");
  var brainFile = document.getElementById("brainFile");
  function useBrain(data) {
    if (data && Array.isArray(data.weights) && data.weights.length === 34) { data.weights = data.weights.concat([EVAL_W[34] || 0, EVAL_W[35] || 0]); } /* older brains: keep the current style */
    if (!data || !Array.isArray(data.weights) || data.weights.length !== FEAT_N ||
        data.weights.some(function (v) { return typeof v !== "number" || !isFinite(v); })) {
      return false;
    }
    EVAL_W = data.weights.slice();
    brainName = String(data.name || "custom").slice(0, 30);
    brainBtn.textContent = "Brain: " + brainName + " (tap to reset)";
    return true;
  }
  try { var savedBrain = localStorage.getItem("helmfallBrain"); if (savedBrain) { useBrain(JSON.parse(savedBrain)); } } catch (e) {}
  brainBtn.addEventListener("click", function () {
    if (brainName !== "built-in") {
      /* A loaded brain: tap again to go back to the built-in one. */
      EVAL_W = BUILTIN_W.slice(); brainName = "built-in"; brainBtn.textContent = "Brain: built-in";
      try { localStorage.removeItem("helmfallBrain"); } catch (e) {}
      return;
    }
    brainFile.click();
  });
  brainFile.addEventListener("change", function () {
    var f = brainFile.files && brainFile.files[0];
    if (!f) { return; }
    f.text().then(function (t) {
      var data; try { data = JSON.parse(t); } catch (e) { data = null; }
      if (useBrain(data)) {
        try { localStorage.setItem("helmfallBrain", JSON.stringify(data)); } catch (e) {}
      } else { brainBtn.textContent = "Brain: not a brain file"; setTimeout(function () { brainBtn.textContent = "Brain: " + brainName; }, 2500); }
      brainFile.value = "";
    });
  });
  /* Formation picker on the title screen (remembered on this device). */
  var formSel = document.getElementById("formSel"), formDesc = document.getElementById("formDesc");
  formSel.innerHTML = FORMATIONS.map(function (f) { return '<option value="' + f.id + '">' + f.name + "</option>"; }).join("");
  /* One standard formation now (was "Haunted Keep"); the picker is hidden. */
  formSel.value = FORMATION_ID;
  function showFormDesc() {
    var f = FORMATIONS.filter(function (x) { return x.id === formSel.value; })[0];
    formDesc.textContent = f ? f.desc : "";
  }
  showFormDesc();
  formSel.addEventListener("change", function () {
    setFormation(formSel.value); showFormDesc();
    try { localStorage.setItem("spyreFormation", formSel.value); } catch (e) {}
  });
  /* ---- Online play with a room code ----
     Peer to peer over WebRTC (PeerJS's free public broker only introduces
     the two phones; moves then go directly between them). The room creator
     plays White and picks the formation. Each move is sent as its index in
     the shared, ordered list of legal moves, so both boards stay identical. */
  var PEERJS_URL = "https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js";
  /* Relay (TURN) through Metered when a direct connection is blocked.
     Fill in the app name (the part before .metered.live) and the API key
     from the Metered dashboard. Left empty, games connect directly only. */
  var METERED_APP = "", METERED_KEY = "";
  var STATIC_ICE = []; /* direct links are no longer used; see the MQTT relay */
  function getIceServers(cb) {
    if (STATIC_ICE && STATIC_ICE.length) { cb(STATIC_ICE); return; }
    if (!METERED_APP || !METERED_KEY) { cb(null); return; }
    var done = false;
    var t = setTimeout(function () { if (!done) { done = true; cb(null); } }, 4000);
    fetch("https://" + METERED_APP + ".metered.live/api/v1/turn/credentials?apiKey=" + encodeURIComponent(METERED_KEY))
      .then(function (r) { return r.json(); })
      .then(function (list) { if (!done) { done = true; clearTimeout(t); cb(Array.isArray(list) ? list : null); } })
      .catch(function () { if (!done) { done = true; clearTimeout(t); cb(null); } });
  }
  var onlineScreen = document.getElementById("onlineScreen");
  var onStatus = document.getElementById("onStatus"), onName = document.getElementById("onName");
  var onCode = document.getElementById("onCode");
  try { onName.value = localStorage.getItem("spyreOnlineName") || ""; } catch (e) {}
  function setOnStatus(t) { onStatus.textContent = t; }
  function sameMove(a, b) {
    return a.fromR === b.fromR && a.fromC === b.fromC && a.toR === b.toR && a.toC === b.toC && a.kind === b.kind &&
      a.targetR === b.targetR && a.targetC === b.targetC && a.promote === b.promote && a.dirR === b.dirR && a.dirC === b.dirC;
  }
  function moveIndex(move) {
    var list = playableMoves(board, turn, seen);
    for (var i = 0; i < list.length; i++) { if (sameMove(list[i], move)) { return i; } }
    return -1;
  }
  function onlineSend(msg) {
    if (online && online.send) {
      msg.n = (online.sendN = (online.sendN || 0) + 1);
      try { online.send(JSON.stringify(msg)); } catch (e) {}
    }
  }
  function onlineLeave() {
    var o = online; online = null;
    chatShow(false);
    updateRestartBtn();
    if (o) { try { o.close(); } catch (e) {} }
    passNames.w = "Player 1"; passNames.b = "Player 2"; barCache.w = barCache.b = null;
  }
  /* Online messages go through a public MQTT relay over a secure web
     socket. Unlike a direct phone-to-phone link, this works on any network
     a web page works on (cell data, strict Wi-Fi). */
  var MQTT_LIB = "https://cdn.jsdelivr.net/npm/mqtt@5/dist/mqtt.min.js";
  var MQTT_BROKER = (/[?&]broker=([^&]+)/.exec(location.search) || [])[1];
  MQTT_BROKER = MQTT_BROKER ? decodeURIComponent(MQTT_BROKER) : "wss://broker.emqx.io:8084/mqtt";
  function loadPeer(cb) {
    if (window.mqtt || /[?&]localnet/.test(location.search)) { cb(); return; }
    var sc = document.createElement("script");
    sc.src = /[?&]broker=/.test(location.search) ? "mqtt.min.js" : MQTT_LIB; sc.onload = cb;
    sc.onerror = function () { setOnStatus("Couldn't load online play. Check your connection."); };
    document.head.appendChild(sc);
  }
  function randomCode() {
    var A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", c = "";
    for (var i = 0; i < 4; i++) { c += A[Math.floor(Math.random() * A.length)]; }
    return c;
  }
  /* Transport: PeerJS normally; ?localnet uses a BroadcastChannel between
     two tabs of the same browser (for testing without the internet). */
  function openTransport(role, code, handlers) {
    if (/[?&]localnet/.test(location.search)) {
      var bc = new BroadcastChannel("spyre-" + code), me = role;
      var t = { send: function (d) { bc.postMessage({ from: me, d: d }); }, close: function () { bc.postMessage({ from: me, bye: 1 }); bc.close(); } };
      bc.onmessage = function (ev) {
        if (ev.data.from === me) { return; }
        if (ev.data.bye) { handlers.close(); return; }
        if (ev.data.hi && role === "host") { handlers.open(t); bc.postMessage({ from: me, hi: 1 }); return; }
        if (ev.data.hi && role === "guest") { handlers.open(t); return; }
        handlers.data(ev.data.d);
      };
      if (role === "guest") { bc.postMessage({ from: me, hi: 1 }); }
      handlers.ready && handlers.ready();
      return t;
    }
    /* MQTT relay: each side listens on its own topic in the room. */
    var opened = false, closedM = false;
    var inTopic = "spyre/v2/" + code + "/" + (role === "host" ? "h" : "g");
    var outTopic = "spyre/v2/" + code + "/" + (role === "host" ? "g" : "h");
    var client = window.mqtt.connect(MQTT_BROKER, {
      clientId: "spyre_" + role + "_" + Math.random().toString(36).slice(2, 10),
      clean: true, connectTimeout: 10000, reconnectPeriod: 2000, keepalive: 20 });
    var apiM = {
      send: function (d) { if (client && client.connected) { client.publish(outTopic, d, { qos: 1 }); } },
      close: function () {
        closedM = true;
        try { client.publish(outTopic, JSON.stringify({ t: "bye" }), { qos: 0 }); } catch (e) {}
        setTimeout(function () { try { client.end(true); } catch (e) {} }, 300);
      }
    };
    client.on("connect", function () {
      client.subscribe(inTopic, { qos: 1 }, function (err) {
        if (err) { handlers.error("network"); return; }
        if (role === "host") { handlers.ready && handlers.ready(); }
        else if (!opened) { opened = true; handlers.open(apiM); }
      });
    });
    client.on("message", function (topic, payload) {
      if (closedM) { return; }
      var d = payload.toString();
      if (role === "host" && !opened) { opened = true; handlers.open(apiM); }
      if (d.indexOf('"t":"bye"') >= 0) { handlers.close(); return; }
      handlers.data(d);
    });
    client.on("error", function () { if (!opened) { handlers.error("network"); } });
    return apiM;
    /* eslint-disable no-unreachable */
    var peer = null, conn = null, closed = false;
    var api = { send: function (d) { if (conn) { conn.send(d); } }, close: function () { closed = true; try { if (peer) { peer.destroy(); } } catch (e) {} } };
    function wire(c) {
      conn = c;
      c.on("open", function () { handlers.open(api); });
      c.on("data", function (d) { handlers.data(d); });
      c.on("close", function () { handlers.close(); });
    }
    getIceServers(function (ice) {
      if (closed) { return; }
      var opts = ice ? { config: { iceServers: ice } } : {};
      if (role === "host") {
        peer = new Peer("spyre-room-" + code, opts);
        peer.on("open", function () { handlers.ready && handlers.ready(); });
        peer.on("connection", function (c) { if (conn) { c.close(); return; } wire(c); });
      } else {
        peer = new Peer(opts);
        peer.on("open", function () { wire(peer.connect("spyre-room-" + code, { reliable: true, serialization: "json" })); });
      }
      peer.on("error", function (err) { handlers.error(err && err.type); });
    });
    return api;
  }
  function myOnlineName() {
    var n = onName.value.trim().slice(0, 16) || PLAYER_NAME;
    try { localStorage.setItem("spyreOnlineName", onName.value.trim()); } catch (e) {}
    return n;
  }
  function beginOnlineGame(names) {
    passNames.w = names.w; passNames.b = names.b;
    if (passNames.w === passNames.b) { passNames.b += " 2"; }
    online.ready = true;
    online.lastSeen = Date.now();
    if (!online.beat) {
      var meB = online;
      meB.beat = setInterval(function () {
        if (online !== meB) { clearInterval(meB.beat); return; }
        onlineSend({ t: "ping" });
        if (meB.ready && Date.now() - meB.lastSeen > 20000 && !meB.lost) {
          meB.lost = true; chatAdd("", "Connection lost. Waiting for your opponent...");
        }
      }, 5000);
    }
    chatShow(true);
    updateRestartBtn();
    onlineScreen.hidden = true;
    fadeFromBlack();
    document.getElementById("titleScreen").hidden = true;
    vsComputer = false; watchMode = false;
    modeEl.textContent = "Mode: online";
    countStart(); barCache.w = barCache.b = null;
    reset();
    setTimeout(function () { say("start", true); }, 600);
  }
  function onlineData(raw) {
    var m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!online) { return; }
    /* Ignore repeats (the relay may deliver a message twice). */
    if (m.n) { if (m.n <= (online.recvN || 0)) { return; } online.recvN = m.n; }
    online.lastSeen = Date.now();
    if (online.lost) { online.lost = false; chatAdd("", "Reconnected."); }
    if (m.t === "ping") { return; }
    if (m.t === "forfeit" && online.ready) {
      var them = online.myColor === "w" ? "b" : "w";
      forfeitGame(them);
      chatAdd("", passNames[them] + " forfeited.");
      return;
    }
    if (m.t === "undoReq" && online.ready) { if (m.ply === ply && !gameOver) { offerTakeback(m.ply); } return; }
    if (m.t === "undoOk" && online.ready) {
      if (m.ply === ply && takeback(online.myColor)) { chatAdd("", "Move taken back. Your turn again."); }
      takebackAsked = null; return;
    }
    if (m.t === "undoNo" && online.ready) { chatAdd("", passNames[online.myColor === "w" ? "b" : "w"] + " said no."); takebackAsked = null; return; }
    if (m.t === "chat" && online.ready) {
      chatAdd(passNames[online.myColor === "w" ? "b" : "w"], String(m.text || "").slice(0, 200), false);
      return;
    }
    if (m.t === "hello" && online.role === "host") {
      /* The guest repeats hello until it hears back, so answer every time,
         but only start the game once. */
      if (!online.names) { online.names = { w: online.name, b: String(m.name || "Guest").slice(0, 16) }; }
      if (m.army && typeof m.army === "object") { online.oppArmy = cleanArmy(m.army); }
      onlineSend({ t: "start", formation: FORMATION_ID, names: online.names, army: myArmyNames(), timed: timedMode, endMin: END_CLOCK_MIN });
      if (!online.ready) { beginOnlineGame(online.names); }
    } else if (m.t === "start" && online.role === "guest") {
      if (online.ready) { return; }
      if (online.helloTimer) { clearInterval(online.helloTimer); online.helloTimer = null; }
      setFormation(m.formation);
      if (m.army && typeof m.army === "object") { online.oppArmy = cleanArmy(m.army); }
      /* The host's room decides the clock. */
      if (typeof m.timed === "boolean") { timedMode = m.timed; if (m.endMin === 10 || m.endMin === 5) { END_CLOCK_MIN = m.endMin; } if (window.paintModes) { window.paintModes(); } }
      beginOnlineGame(m.names);
      chatAdd("", timedMode ? "Timed game: 10 minutes each, then " + END_CLOCK_MIN + " + 3 s a move after the collapse." : "Untimed game.");
    } else if (m.t === "move" && online.ready) {
      var list = playableMoves(board, turn, seen);
      if (m.ply !== ply || !list[m.i]) { render("Out of sync", "The boards don't match. Start a new game."); return; }
      online.applyingRemote = true;
      try { doMove(list[m.i]); } finally { online.applyingRemote = false; }
    } else if (m.t === "reset" && online.ready) {
      reset();
    }
  }
  function onlineStart(role, code) {
    loadPeer(function () {
      online = { role: role, code: code, myColor: role === "host" ? "w" : "b", ready: false, name: myOnlineName() };
      var me = online;
      var t = openTransport(role, code, {
        ready: function () { if (role === "host") { setOnStatus("Waiting for your opponent to join..."); } },
        open: function (tr) {
          if (online !== me) { return; }
          me.send = tr.send; me.close = tr.close;
          if (role === "guest") {
            setOnStatus("Connected. Starting...");
            /* Say hello now and keep repeating until the host answers: the
               first message can get lost while the link is still settling. */
            onlineSend({ t: "hello", name: me.name, army: myArmyNames() });
            var tries = 0;
            me.helloTimer = setInterval(function () {
              if (online !== me || me.ready) { clearInterval(me.helloTimer); return; }
              if (++tries > 20) { clearInterval(me.helloTimer); setOnStatus("No one answered in room " + code + ". Check the code, and make sure your friend's screen is still on the room code."); return; }
              onlineSend({ t: "hello", name: me.name, army: myArmyNames() });
            }, 700);
          }
          else { setOnStatus("Opponent joined. Starting..."); }
        },
        data: onlineData,
        close: function () {
          if (online !== me) { return; }
          me.ready = false; me.send = null;
          render("Opponent left", "The connection closed. Menu > Main menu to start another game.");
          chatAdd("", "Your opponent left.");
        },
        error: function (type) {
          if (online !== me) { return; }
          if (type === "network") { setOnStatus("Couldn't reach the game server. Check your connection and try again."); }
          else if (type === "unavailable-id") { setOnStatus("That room code is taken. Try again."); }
          else if (type === "peer-unavailable") { setOnStatus("No room with that code. Check it and try again."); }
          else if (type === "browser-incompatible") { setOnStatus("Online play can't run here. Open unmxd.github.io/spyre in Safari or Chrome."); }
          else { setOnStatus("Connection problem (" + (type || "unknown") + "). Try again."); }
          online = null; document.getElementById("onPick").hidden = false; document.getElementById("onWait").hidden = true;
        }
      });
      me.send = me.send || null; me.close = t.close;
    });
  }
  document.getElementById("titleOnline").addEventListener("click", function () {
    onlineScreen.hidden = false; setOnStatus("");
    document.getElementById("onPick").hidden = false; document.getElementById("onWait").hidden = true;
  });
  document.getElementById("onCreate").addEventListener("click", function () {
    var code = randomCode();
    document.getElementById("onShowCode").textContent = code;
    document.getElementById("onPick").hidden = true; document.getElementById("onWait").hidden = false;
    setOnStatus("Opening the room...");
    setFormation(formSel.value);
    onlineStart("host", code);
  });
  document.getElementById("onJoin").addEventListener("click", function () {
    var code = onCode.value.trim().toUpperCase();
    if (code.length < 4) { setOnStatus("Type the 4-letter room code."); return; }
    setOnStatus("Joining room " + code + "...");
    onlineStart("guest", code);
  });
  document.getElementById("onShare").addEventListener("click", function () {
    var url = location.href.split("#")[0].split("?")[0] + "?room=" + document.getElementById("onShowCode").textContent;
    try { navigator.clipboard.writeText(url); setOnStatus("Invite link copied. Send it to your friend."); }
    catch (e) { setOnStatus(url); }
  });
  document.getElementById("onBack").addEventListener("click", function () { onlineLeave(); onlineScreen.hidden = true; });
  /* An invite link (?room=ABCD) opens straight to Join with the code filled in. */
  (function () {
    var m = /[?&]room=([A-Za-z0-9]{4,6})/.exec(location.search);
    if (m) { onlineScreen.hidden = false; onCode.value = m[1].toUpperCase(); setOnStatus("Enter your name and tap Join room."); }
  })();
  /* Entering a game: black, then the board fades up. */
  /* A line of the old lore, spoken over black before the board appears. */
  var LORE = [
    "In the beginning there was the tower, and on the tower, the Spyre. Ages have turned since then, and every age has ended the same way. In fire..."
  ];
  var loreLast = -1, veilTimers = [];
  function fadeFromBlack() {
    if (window.fadeTitleSong) { window.fadeTitleSong(); }
    if (musicResume) { musicResume = false; setTimeout(function () { setMusic(true); }, 0); }
    var v = document.getElementById("fadeVeil");
    if (!v) {
      v = document.createElement("div"); v.id = "fadeVeil"; v.innerHTML = "<p class='lore'></p>"; document.body.appendChild(v);
      v.addEventListener("click", function () { veilTimers.forEach(clearTimeout); v.classList.add("out"); setTimeout(function () { v.hidden = true; }, 1600); });
    }
    var i; do { i = Math.floor(Math.random() * LORE.length); } while (i === loreLast && LORE.length > 1); loreLast = i;
    veilTimers.forEach(clearTimeout); veilTimers = [];
    v.classList.remove("out", "say"); v.hidden = false; void v.offsetWidth;
    veilTimers.push(setTimeout(function () { v.classList.add("out"); }, 400));
    veilTimers.push(setTimeout(function () { v.hidden = true; }, 2000));
  }
  /* ---- Puzzles: set positions, you play Dawn (white). Every puzzle was
     checked with this engine: "win" puzzles have exactly one winning
     move; the "save" puzzle has exactly one move that stops the threat. ---- */
  var PUZZLE_GROUPS = [{"type": "infantry", "puzzles": [{"name": "Shove", "level": "Easy", "goal": "fall", "text": "Knock an enemy piece off the tower.", "hint": "A Gargoyle shoves the piece next to him.", "pieces": [["e2", "queen", "w"], ["e5", "queen", "b"], ["b6", "gargoyle", "w"], ["a6", "archer", "b"], ["d5", "highguard", "b"]]}, {"name": "The Charge", "level": "Medium", "goal": "win", "text": "Win in 1: throw the Dusk Empress off the tower.", "hint": "A Vanguard can charge 2 squares into a piece.", "pieces": [["e9", "queen", "b"], ["d9", "highguard", "b"], ["f9", "highguard", "b"], ["c8", "archer", "b"], ["g8", "archer", "b"], ["e7", "infantry", "w"], ["e2", "queen", "w"], ["d2", "highguard", "w"], ["f2", "highguard", "w"]]}, {"name": "Feed the Spyre", "level": "Hard", "goal": "win", "text": "Win in 1 after the collapse. The best win there is.", "hint": "Push her into the center.", "pieces": [["e6", "queen", "b"], ["d7", "highguard", "b"], ["f7", "highguard", "b"], ["d6", "highguard", "b"], ["f6", "brute", "b"], ["e7", "infantry", "w"], ["e3", "queen", "w"], ["d3", "highguard", "w"]], "ring": 1, "pyre": true, "ply": 43}]}, {"type": "brute", "puzzles": [{"name": "Heave", "level": "Easy", "goal": "fall", "text": "Knock an enemy piece off the tower.", "hint": "The Broth shoves the piece next to him.", "pieces": [["e2", "queen", "w"], ["e5", "queen", "b"], ["h8", "brute", "w"], ["h9", "archer", "b"], ["d5", "highguard", "b"]]}, {"name": "Brute Force", "level": "Medium", "goal": "win", "text": "Win in 1: a Vanguard stands in front of her. Doesn't matter.", "hint": "The Broth shoves a row of two.", "pieces": [["e9", "queen", "b"], ["e8", "infantry", "b"], ["d9", "gargoyle", "b"], ["f9", "gargoyle", "b"], ["d8", "highguard", "b"], ["e7", "brute", "w"], ["e2", "queen", "w"], ["d2", "highguard", "w"]]}, {"name": "Through the Ranks", "level": "Hard", "goal": "win", "text": "Win in 1: your own Mage is in the way.", "hint": "Your own piece can be part of the row he shoves.", "pieces": [["e9", "queen", "b"], ["d9", "highguard", "b"], ["f9", "highguard", "b"], ["d8", "brute", "b"], ["e8", "mage", "w"], ["e7", "brute", "w"], ["e2", "queen", "w"]]}]}, {"type": "archer", "puzzles": [{"name": "Pin Her", "level": "Easy", "goal": "pinq", "text": "Pin the Dusk Empress with an arrow.", "hint": "Shoot straight at her. A piece right behind her keeps her in place.", "pieces": [["e5", "queen", "b"], ["e6", "highguard", "b"], ["d6", "highguard", "b"], ["f6", "highguard", "b"], ["e2", "archer", "w"], ["c1", "queen", "w"]]}, {"name": "Arrow of Fate", "level": "Medium", "goal": "win", "text": "Win in 1: she's on the edge, but out of reach. Or is she?", "hint": "An arrow knocks the first piece it hits back one square.", "pieces": [["a5", "queen", "b"], ["a6", "highguard", "b"], ["a4", "highguard", "b"], ["b6", "highguard", "b"], ["c3", "brute", "b"], ["f5", "archer", "w"], ["e2", "queen", "w"], ["d2", "highguard", "w"], ["f2", "highguard", "w"]]}, {"name": "Corner Shot", "level": "Hard", "goal": "win", "text": "Win in 1: no straight line to her.", "hint": "Birdsong shoots diagonally too.", "pieces": [["a7", "queen", "b"], ["b7", "highguard", "b"], ["a8", "highguard", "b"], ["a6", "highguard", "b"], ["b8", "brute", "b"], ["d4", "archer", "w"], ["g7", "archer", "w"], ["e2", "queen", "w"]]}]}, {"type": "mage", "puzzles": [{"name": "Staff Strike", "level": "Easy", "goal": "fall", "text": "Knock an enemy piece off the tower.", "hint": "The Mage shoves the piece right beside him.", "pieces": [["e2", "queen", "w"], ["e8", "queen", "b"], ["h6", "mage", "w"], ["i6", "brute", "b"], ["c5", "highguard", "b"]]}, {"name": "Rise of Stone", "level": "Medium", "goal": "stone:3", "text": "Turn three enemies to stone in one move.", "hint": "The Mage can bring back a fallen piece on his square. Which one turns its neighbors to stone?", "fallen": {"w": ["wraith", "brute", "archer"], "b": []}, "pieces": [["e2", "queen", "w"], ["e9", "queen", "b"], ["e5", "mage", "w"], ["e6", "brute", "b"], ["d5", "archer", "b"], ["f5", "infantry", "b"], ["c8", "highguard", "b"], ["g3", "infantry", "w"]]}, {"name": "Spyre Strike", "level": "Hard", "goal": "win", "text": "Win in 1 after the collapse: she stands right above the Spyre.", "hint": "The Mage's shove works on her too.", "pieces": [["e6", "queen", "b"], ["d6", "highguard", "b"], ["f6", "highguard", "b"], ["e7", "mage", "w"], ["d7", "brute", "b"], ["f7", "archer", "b"], ["e2", "queen", "w"]], "ring": 1, "pyre": true, "ply": 43}]}, {"type": "gargoyle", "puzzles": [{"name": "Shove", "level": "Easy", "goal": "fall", "text": "Knock an enemy piece off the tower.", "hint": "A Gargoyle shoves the piece next to him.", "pieces": [["e2", "queen", "w"], ["e5", "queen", "b"], ["b6", "gargoyle", "w"], ["a6", "archer", "b"], ["d5", "highguard", "b"]]}, {"name": "Sacrifice!", "level": "Medium", "goal": "win", "text": "Win in 1: she's surrounded by guards. Give something up.", "hint": "A Gargoyle on the edge can drag an enemy beside him down with him.", "pieces": [["d8", "queen", "b"], ["c8", "highguard", "b"], ["e8", "highguard", "b"], ["d7", "highguard", "b"], ["c7", "brute", "b"], ["e7", "brute", "b"], ["d9", "gargoyle", "w"], ["e2", "queen", "w"], ["d2", "highguard", "w"]]}, {"name": "Into the Light", "level": "Hard", "goal": "win", "text": "Win in 1 after the collapse. She's right next to your Gargoyle.", "hint": "The Spyre behind him counts like the edge.", "pieces": [["e7", "queen", "b"], ["d7", "highguard", "b"], ["f7", "highguard", "b"], ["d8", "highguard", "b"], ["f8", "brute", "b"], ["e6", "gargoyle", "w"], ["e3", "queen", "w"], ["d3", "highguard", "w"]], "ring": 1, "pyre": true, "ply": 43}]}, {"type": "wraith", "puzzles": [{"name": "Stone Gaze", "level": "Easy", "goal": "stone:1", "text": "Turn an enemy piece to stone.", "hint": "The Neverbourne leaps in an L. Enemies straight beside it turn to stone.", "pieces": [["e2", "queen", "w"], ["e8", "queen", "b"], ["b4", "wraith", "w"], ["d6", "brute", "b"], ["g6", "highguard", "b"]]}, {"name": "Two at Once", "level": "Medium", "goal": "stone:2", "text": "Turn two enemies to stone in one move.", "hint": "Find the square that touches both.", "pieces": [["e2", "queen", "w"], ["e8", "queen", "b"], ["b4", "wraith", "w"], ["c7", "brute", "b"], ["d6", "archer", "b"], ["g7", "highguard", "b"]]}, {"name": "Delivery", "level": "Hard", "goal": "stone:3", "text": "Turn three enemies to stone in one move.", "hint": "Your Neverbourne can't leap there. But someone can move it.", "pieces": [["e2", "queen", "w"], ["e9", "queen", "b"], ["d4", "wraith", "w"], ["d3", "brute", "w"], ["d6", "brute", "b"], ["c5", "archer", "b"], ["e5", "highguard", "b"]]}]}, {"type": "highguard", "puzzles": [{"name": "Bodyguard", "level": "Easy", "goal": "save", "text": "Survive: their Broth is about to shove your Empress off.", "hint": "A Templar shoves the piece next to him.", "pieces": [["e1", "queen", "w"], ["e2", "brute", "b"], ["f1", "highguard", "w"], ["g2", "highguard", "w"], ["e9", "queen", "b"]]}, {"name": "Holy Shove", "level": "Medium", "goal": "win", "text": "Win in 1.", "hint": "Templars shove too.", "pieces": [["e9", "queen", "b"], ["d9", "highguard", "b"], ["f8", "highguard", "b"], ["d8", "brute", "b"], ["e8", "highguard", "w"], ["e2", "queen", "w"]]}, {"name": "Recall!", "level": "Hard", "goal": "save", "text": "Survive: only one move saves her.", "hint": "Once a game, a Templar can trade places with his Empress from anywhere.", "pieces": [["e9", "queen", "b"], ["d9", "highguard", "b"], ["e2", "brute", "b"], ["c4", "archer", "b"], ["e1", "queen", "w"], ["h6", "highguard", "w"], ["a5", "infantry", "w"]]}]}];
  var PUZZLES = []; PUZZLE_GROUPS.forEach(function (g, gi) { g.puzzles.forEach(function (pz) { pz.group = gi; pz.type = g.type; PUZZLES.push(pz); }); });
  var puzzleMode = null, savedTimed = null;
  function puzzleSolved() { try { return JSON.parse(localStorage.getItem("spyre_puzzles") || "{}"); } catch (e) { return {}; } }
  function puzzleBoard(pz) {
    var b = emptyBoard();
    pz.pieces.forEach(function (x, i) { var c = "abcdefghi".indexOf(x[0][0]), r = 9 - Number(x[0].slice(1)); b[r][c] = { type: x[1], color: x[2], id: "pz" + i }; if (x[3]) { b[r][c].pinned = true; } });
    return b;
  }
  function renderPuzzleList() {
    var done = puzzleSolved(), COL = { Easy: "#3f8fd0", Medium: "#e0a43a", Hard: "#d0573f" }, k = 0;
    document.getElementById("puzzleList").innerHTML = PUZZLE_GROUPS.map(function (g) {
      var solved = g.puzzles.filter(function (pz) { return done[pz.type + ":" + pz.name]; }).length;
      return '<details class="pzg"><summary class="pzg-h"><span class="pzg-ico">' + miniPiece(g.type, "w") + '</span><span><b>' + NAME[g.type] + '</b><small>' + solved + " / " + g.puzzles.length + ' solved</small></span></summary><div class="pzg-list">' +
        g.puzzles.map(function (pz) { var i = k++;
          return '<button type="button" class="pzc' + (done[pz.type + ":" + pz.name] ? " solved" : "") + '" data-i="' + i + '" style="--pc:' + COL[pz.level] + '"><span class="n"><span>' + pz.level[0] +
            '</span></span><span><b>' + pz.name + '</b><small>' + pz.text + '</small></span><span class="tag">' + pz.level + "</span></button>"; }).join("") + "</div></details>";
    }).join("");
  }
  function openPuzzles() { renderPuzzleList(); document.getElementById("puzzlePanel").hidden = false; }
  function startPuzzle(i) {
    var pz = PUZZLES[i]; if (!pz) { return; }
    document.getElementById("puzzlePanel").hidden = true;
    fadeFromBlack();
    if (online) { onlineLeave(); }
    if (savedTimed === null) { savedTimed = timedMode; }
    timedMode = false;
    watchMode = false; vsComputer = true;
    document.getElementById("titleScreen").hidden = true;
    puzzleMode = { i: i, pz: pz, state: "play" };
    RAISE_POOL = pz.fallen || { w: [], b: [] }; /* a puzzle lists any fallen pieces the Mage can raise */
    barCache.w = barCache.b = null;
    reset();
    document.getElementById("pzbName").textContent = NAME[pz.type] + " \u00b7 " + pz.level + " \u00b7 " + pz.name;
    document.getElementById("pzbGoal").textContent = pz.text;
    document.getElementById("puzzleBar").hidden = false;
    document.getElementById("pzbNext").textContent = i + 1 < PUZZLES.length ? "Next" : "Done";
    puzzleMode.start = board.map(function (row) { return row.slice(); });
    render("Your move", pz.text);
  }
  function leavePuzzles() {
    if (!puzzleMode) { return; }
    puzzleMode = null; RAISE_POOL = null;
    if (savedTimed !== null) { timedMode = savedTimed; savedTimed = null; }
    document.getElementById("puzzleBar").hidden = true;
  }
  /* Watches the puzzle after every move: solved, failed, or keep going. */
  function pzStones(b, col) { var n = 0; for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) { var q = b[r][c];
    if (q && q.color === col && q.type !== "queen" && q.type !== "wraith" && q.type !== "wall" && haunted(b, r, c, col)) { n++; } } } return n; }
  function pzCount(b, col) { var n = 0; b.forEach(function (row) { row.forEach(function (q) { if (q && q.color === col) { n++; } }); }); return n; }
  function pzQueenPinned(b, col) { for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) { var q = b[r][c]; if (q && q.type === "queen" && q.color === col) { return !!q.pinned; } } } return false; }
  /* Watches the puzzle after every move: solved, failed, or keep going. */
  function puzzleReferee() {
    var P = puzzleMode;
    if (!P || P.state !== "play" || viewIndex !== null || !P.start) { return; }
    var made = ply - P.startPly, w = winnerOf(board) || (gameOver ? endWinner : null), g = P.pz.goal;
    if (made === 0) { return; }
    if (g === "save") { if (w === "b") { puzzleDone(false); } else if (made >= 2) { puzzleDone(true); } return; }
    var ok = g === "win" ? w === "w" :
      g === "fall" ? pzCount(board, "b") < pzCount(P.start, "b") :
      g === "pinq" ? pzQueenPinned(board, "b") && !pzQueenPinned(P.start, "b") :
      pzStones(board, "b") - pzStones(P.start, "b") >= Number(g.split(":")[1]);
    puzzleDone(!!ok);
  }
  function puzzleDone(ok) {
    var P = puzzleMode; if (!P) { return; }
    P.state = ok ? "won" : "lost";
    if (P.pz.goal !== "save" || !ok) { gameOver = true; moveSeq++; } /* the computer doesn't reply */
    if (ok) {
      var d = puzzleSolved(); d[P.pz.type + ":" + P.pz.name] = true; try { localStorage.setItem("spyre_puzzles", JSON.stringify(d)); } catch (e) {}
      setTimeout(function () { callout("level", "Solved!", ""); }, 900);
      render("Solved!", "Nice. Tap Next for the next puzzle.");
    } else {
      setTimeout(function () { callout("pin", "Not quite", ""); }, 700);
      render("Not quite", "Tap Retry to try again, or Hint for a clue.");
    }
  }
  document.getElementById("titlePuzzles").addEventListener("click", openPuzzles);
  document.getElementById("pzLearn").addEventListener("click", function () { document.getElementById("howto").click(); });
  document.getElementById("puzzleClose").addEventListener("click", function () { document.getElementById("puzzlePanel").hidden = true; });
  document.getElementById("puzzleList").addEventListener("click", function (ev) { var b = ev.target.closest(".pzc"); if (b) { caveRock(); startPuzzle(Number(b.getAttribute("data-i"))); } });
  document.getElementById("pzbRetry").addEventListener("click", function () { if (puzzleMode) { startPuzzle(puzzleMode.i); } });
  document.getElementById("pzbNext").addEventListener("click", function () { if (!puzzleMode) { return; } if (puzzleMode.i + 1 < PUZZLES.length) { startPuzzle(puzzleMode.i + 1); } else { openPuzzles(); } });
  document.getElementById("pzbList").addEventListener("click", openPuzzles);
  document.getElementById("pzbHint").addEventListener("click", function () { if (puzzleMode) { render(statusEl.textContent, "Hint: " + puzzleMode.pz.hint); } });
  function startFromTitle(cpu, watch) {
    fadeFromBlack();
    leavePuzzles();
    if (online) { onlineLeave(); }
    setFormation(formSel.value); countStart(); barCache.w = barCache.b = null;
    setTimeout(function () { say("start", true); }, 600);
    watchMode = !!watch;
    vsComputer = cpu || !!watch;
    modeEl.textContent = vsComputer ? "Mode: vs computer" : "Mode: 2 players";
    document.getElementById("titleScreen").hidden = true;
    reset();
  }
  document.getElementById("titleCpu").addEventListener("click", function () { caveRock(); startFromTitle(true); });
  document.getElementById("titleWatch").addEventListener("click", function () { startFromTitle(true, true); });
  /* Pass and play asks for both names first (remembered on this device). */
  var nameScreen = document.getElementById("nameScreen");
  var nameInW = document.getElementById("nameInW"), nameInB = document.getElementById("nameInB");
  try { var savedNames = JSON.parse(localStorage.getItem("helmfallNames") || "null");
    if (savedNames) { nameInW.value = savedNames.w || ""; nameInB.value = savedNames.b || ""; } } catch (e) {}
  document.getElementById("titlePass").addEventListener("click", function () {
    nameScreen.hidden = false;
    try { nameInW.focus(); } catch (e) {}
  });
  document.getElementById("nameBack").addEventListener("click", function () { nameScreen.hidden = true; });
  nameScreen.addEventListener("submit", function (ev) {
    ev.preventDefault();
    passNames.w = nameInW.value.trim().slice(0, 16) || "Player 1";
    passNames.b = nameInB.value.trim().slice(0, 16) || "Player 2";
    if (passNames.w === passNames.b) { passNames.b += " 2"; }
    try { localStorage.setItem("helmfallNames", JSON.stringify({ w: nameInW.value.trim(), b: nameInB.value.trim() })); } catch (e) {}
    nameScreen.hidden = true;
    barCache.w = barCache.b = null;
    startFromTitle(false);
  });
  document.getElementById("titleHow").addEventListener("click", function () { document.getElementById("howto").click(); });
  modeEl.addEventListener("click", function () {
    /* Online (and puzzles): the mode is fixed; switching it would reset this
       board only and hand a side to the computer, splitting the game. */
    if (online || puzzleMode) { return; }
    vsComputer = !vsComputer;
    modeEl.textContent = vsComputer
      ? "Mode: vs computer" : "Mode: 2 players";
    reset();
  });
  setupEl.addEventListener("click", function () {
    if (setupMode) { exitSetup(); } else { enterSetup(); }
  });
  paletteEl.addEventListener("click", function (event) {
    var btn = event.target.closest(".pal-btn");
    if (!btn) { return; }
    toolColor = btn.getAttribute("data-color");
    toolType = btn.getAttribute("data-type");
    updatePalette();
    render("Setup", setupHint(colorName(toolColor) + " " + NAME[toolType] + " selected."));
  });
  eraseToolEl.addEventListener("click", function () {
    toolType = null;
    updatePalette();
    render("Setup", setupHint("Erase selected."));
  });
  document.getElementById("setupClear").addEventListener("click", function () {
    board = emptyBoard();
    render("Setup", setupHint("Board cleared."));
  });
  document.getElementById("setupReset").addEventListener("click", function () {
    board = initialBoard();
    render("Setup", setupHint("Back to the standard formation."));
  });
  /* Mirror one side onto the other: rotational 180 copy, so a piece at
     r,c becomes the opponent color at 8-r,8-c. The source side is left
     exactly as it is; the opponent side is replaced by the copy. If a
     mirrored piece would land on a source piece, the source piece wins
     and that copy is skipped. */
  function mirrorSide(source) {
    var target = opponent(source);
    var copies = [];
    for (var r = 0; r < 9; r++) {
      for (var c = 0; c < 9; c++) {
        var p = board[r][c];
        if (p && p.color === source) {
          copies.push({ r: 8 - r, c: 8 - c, type: p.type });
        }
      }
    }
    if (!copies.length) {
      render("Setup", setupHint("No " + colorName(source) + " pieces to mirror."));
      return;
    }
    for (var r2 = 0; r2 < 9; r2++) {
      for (var c2 = 0; c2 < 9; c2++) {
        if (board[r2][c2] && board[r2][c2].color === target) {
          board[r2][c2] = null;
        }
      }
    }
    var placed = 0, skipped = 0;
    copies.forEach(function (copy) {
      if (isCorner(copy.r, copy.c) || board[copy.r][copy.c]) {
        skipped++;
        return;
      }
      board[copy.r][copy.c] = { type: copy.type, color: target };
      placed++;
    });
    render("Setup", setupHint("Mirrored " + colorName(source) + " to " +
      colorName(target) + ", " + placed + " placed" +
      (skipped ? ", " + skipped + " skipped" : "") + "."));
  }
  document.getElementById("setupMirrorW").addEventListener("click", function () {
    mirrorSide("w");
  });
  document.getElementById("setupMirrorB").addEventListener("click", function () {
    mirrorSide("b");
  });
  document.getElementById("setupDone").addEventListener("click", exitSetup);
  document.getElementById("setupCopy").addEventListener("click", function () {
    updateSetupText();
    var text = setupTextEl.value;
    function copied() {
      render("Setup", setupHint("Setup text copied. Paste it to Bobby."));
    }
    function manual() {
      setupTextEl.focus();
      setupTextEl.select();
      render("Setup", setupHint("Copy failed here; the text below is selected, copy it by hand."));
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(copied, function () {
        setupTextEl.focus();
        setupTextEl.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        if (ok) { copied(); } else { manual(); }
      });
    } else {
      setupTextEl.focus();
      setupTextEl.select();
      var ok2 = false;
      try { ok2 = document.execCommand("copy"); } catch (e) { ok2 = false; }
      if (ok2) { copied(); } else { manual(); }
    }
  });
  setupTextEl.addEventListener("click", function () { setupTextEl.select(); });

  /* ---- balance sim: computer vs computer, quick depth-2 games ---- */
  var simEl = document.getElementById("sim");
  var simPanelEl = document.getElementById("simPanel");
  var simRunning = false;
  function simOneGame() {
    var savedRing = RING;
    try { return simOneGameInner(); } finally { RING = savedRing; }
  }
  function simOneGameInner() {
    RING = 0;
    var simBoard = initialBoard(), simTurn = "w", ply = 0;
    var simSeen = {};
    simSeen[boardKey(simBoard, simTurn)] = 1;
    var g = { winner: null, ply: 0, firstFall: null, queenKillBy: null,
      queenKillKind: null, shots: 0, shotFalls: 0, sacrifices: 0,
      wallPushes: 0, firstShotColor: null, openingShot: false };
    while (ply < 300) {
      SEARCH_PLY = ply;
      var move = simPickMove(simBoard, simTurn, simSeen, 2, 6, Math.random);
      if (!move) { g.winner = "draw"; break; }
      var mover = simBoard[move.fromR][move.fromC];
      if (move.kind === "shoot") {
        g.shots++;
        if (!g.firstShotColor) { g.firstShotColor = simTurn; }
        if (ply + 1 <= 10) { g.openingShot = true; }
      }
      if (move.kind === "sacrifice") { g.sacrifices++; }
      if (move.kind === "push" && move.line &&
          move.line.some(function (d) {
            return d.type === "wall" && d.color === simTurn;
          })) { g.wallPushes++; }
      var result = applyMove(simBoard, move);
      simBoard = result.board;
      ply++;
      if (ply % CRUMBLE_EVERY === 0 && RING < MAX_RING && !winnerOf(simBoard)) {
        RING++;
        var crs = crumble(simBoard);
        simBoard = crs.board;
        simSeen = {};
        var cq = crs.fallen.filter(function (f) { return f.type === "queen"; });
        if (cq.length === 2) { g.winner = opponent(simTurn); break; }
        if (cq.length === 1) { g.queenKillBy = "crumble"; g.queenKillKind = "crumble"; }
      }
      if (result.fallen) {
        if (g.firstFall === null) { g.firstFall = ply; }
        if (move.kind === "shoot") { g.shotFalls++; }
        if (result.fallen.type === "queen") {
          g.queenKillBy = mover.type;
          g.queenKillKind = move.kind;
        }
      }
      var win = winnerOf(simBoard);
      if (win) { g.winner = win; break; }
      simTurn = opponent(simTurn);
      var key = boardKey(simBoard, simTurn);
      simSeen[key] = (simSeen[key] || 0) + 1;
      if (!playableMoves(simBoard, simTurn, simSeen).length) {
        g.winner = "draw";
        break;
      }
    }
    if (!g.winner) { g.winner = "draw"; }
    g.ply = ply;
    return g;
  }
  function countText(counts) {
    var parts = Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a];
    }).map(function (k) { return k + " " + counts[k]; });
    return parts.length ? parts.join(", ") : "none";
  }
  simEl.addEventListener("click", function () {
    if (simRunning) { return; }
    simRunning = true;
    var total = 24, done = 0;
    var agg = { w: 0, b: 0, draw: 0, ply: 0, firstFall: 0, firstFallGames: 0,
      shots: 0, shotFalls: 0, sacrifices: 0, wallPushes: 0,
      queenKillBy: {}, queenKillKind: {},
      firstShooterWins: 0, firstShooterGames: 0, openingShotGames: 0 };
    simPanelEl.hidden = false;
    simPanelEl.textContent = "sim: playing 0/" + total + " games...";
    simEl.textContent = "Balance sim: running";
    function step() {
      var g = simOneGame();
      done++;
      agg[g.winner]++;
      agg.ply += g.ply;
      if (g.firstFall !== null) {
        agg.firstFall += g.firstFall;
        agg.firstFallGames++;
      }
      agg.shots += g.shots;
      agg.shotFalls += g.shotFalls;
      agg.sacrifices += g.sacrifices;
      agg.wallPushes += g.wallPushes;
      if (g.queenKillBy) {
        agg.queenKillBy[NAME[g.queenKillBy]] =
          (agg.queenKillBy[NAME[g.queenKillBy]] || 0) + 1;
        agg.queenKillKind[g.queenKillKind] =
          (agg.queenKillKind[g.queenKillKind] || 0) + 1;
      }
      if (g.firstShotColor) {
        agg.firstShooterGames++;
        if (g.winner === g.firstShotColor) { agg.firstShooterWins++; }
      }
      if (g.openingShot) { agg.openingShotGames++; }
      if (done < total) {
        simPanelEl.textContent =
          "sim: playing " + done + "/" + total + " games...";
        setTimeout(step, 0);
        return;
      }
      simRunning = false;
      simEl.textContent = "Balance sim";
      function pct(n) { return Math.round(100 * n / total) + "%"; }
      simPanelEl.textContent = [
        "sim: " + total + " computer vs computer games, quick depth-2 " +
          "search, cap 300 half-moves. Small sample, rough check only.",
        "White " + agg.w + " (" + pct(agg.w) + ") · Black " + agg.b +
          " (" + pct(agg.b) + ") · draws " + agg.draw +
          " (" + pct(agg.draw) + ")",
        "avg length " + (agg.ply / total).toFixed(1) + " half-moves" +
          (agg.firstFallGames
            ? ", first piece falls at half-move " +
              (agg.firstFall / agg.firstFallGames).toFixed(1) + " on avg"
            : ""),
        "Empress taken by: " + countText(agg.queenKillBy) +
          " (" + countText(agg.queenKillKind) + ")",
        "Birdsong shots " + agg.shots + ", shot takedowns " + agg.shotFalls +
          " · Gargoyle sacrifices " + agg.sacrifices +
          " · Wall pushes " + agg.wallPushes +
          " (" + (agg.wallPushes / total).toFixed(2) + "/game)",
        "first shooter won " + agg.firstShooterWins + "/" +
          agg.firstShooterGames + " · a shot in the first 10 half-moves " +
          "in " + agg.openingShotGames + "/" + total + " games"
      ].join("\n");
    }
    setTimeout(step, 0);
  });

  /* ---- more / how to play ---- */
  var menuSheet = document.getElementById("menuSheet");
  var menuShade = document.getElementById("menuShade");
  function closeMenu() { menuSheet.hidden = true; menuShade.hidden = true; }
  document.getElementById("menuBtn").addEventListener("click", function () {
    var open = menuSheet.hidden;
    menuSheet.hidden = !open; menuShade.hidden = !open;
  });
  menuShade.addEventListener("click", closeMenu);
  document.getElementById("menuClose").addEventListener("click", closeMenu);
  document.getElementById("menuResume").addEventListener("click", closeMenu);
  /* Settings rows read "Name: value"; show them as a label with a value pill (on/off as a switch). */
  function msFormat(b) {
    if (b.querySelector(".ms-v")) { return; }
    var txt = b.textContent, k = txt.indexOf(":");
    if (k < 0) { return; }
    var name = txt.slice(0, k).trim(), val = txt.slice(k + 1).trim();
    var sw = val === "on" || val === "off";
    b.innerHTML = '<span class="ms-n"></span><span class="ms-v' + (sw ? " sw" + (val === "on" ? " on" : "") : "") + '"></span>';
    b.querySelector(".ms-n").textContent = name;
    b.querySelector(".ms-v").textContent = sw ? "" : val;
  }
  [].forEach.call(menuSheet.querySelectorAll(".ms-tog"), function (b) {
    msFormat(b);
    new MutationObserver(function () { msFormat(b); }).observe(b, { childList: true, characterData: true, subtree: true });
  });
  /* Back to the title screen to pick a mode and formation. */

  /* ---- Intro: UNMXD Studios fades in with the Spyre theme, then the title ---- */
  (function () {
    var veil = document.getElementById("introVeil"), logo = document.getElementById("studioLogo"), tap = document.getElementById("tapBegin");
    var song = document.getElementById("titleSong"), ts = document.getElementById("titleScreen");
    var leaves = ts.querySelector(".tsLeaves"), motes = ts.querySelector(".tsMotes");
    for (var m = 0; m < 26; m++) {
      var d = document.createElement("i");
      d.style.left = (Math.random() * 100).toFixed(1) + "%";
      d.style.setProperty("--sx", ((Math.random() - 0.5) * 80).toFixed(0) + "px");
      d.style.animationDuration = (7 + Math.random() * 8).toFixed(1) + "s";
      d.style.animationDelay = (-Math.random() * 15).toFixed(1) + "s";
      var z = 0.5 + Math.random() * 1.1; d.style.width = d.style.height = (4 * z).toFixed(1) + "px";
      if (Math.random() < 0.35) { d.style.background = "#ffd9a8"; d.style.boxShadow = "0 0 6px 2px rgba(255,150,60,0.8), 0 0 12px 4px rgba(255,90,30,0.35)"; }
      motes.appendChild(d);
    }
    for (var i = 0; i < 0; i++) { /* falling leaves removed */
      var l = document.createElement("i");
      l.style.left = (Math.random() * 100).toFixed(1) + "%";
      l.style.animationDuration = (9 + Math.random() * 9).toFixed(1) + "s";
      l.style.animationDelay = (-Math.random() * 18).toFixed(1) + "s";
      var sc = 0.6 + Math.random() * 0.8; l.style.width = (16 * sc) + "px"; l.style.height = (14 * sc) + "px";
      leaves.appendChild(l);
    }
    var started = false, timers = [];
    function later(f, ms) { timers.push(setTimeout(f, ms)); }
    function showTitle() {
      ts.classList.remove("tsIn"); void ts.offsetWidth; ts.classList.add("tsIn");
      veil.classList.add("gone");
      later(function () { veil.hidden = true; }, 2300);
    }
    function run() {
      if (started) { return; } started = true;
      tap.hidden = true;
      /* Logo, then the lore line by line, then the title as the song swells. */
      var spans = document.querySelectorAll("#introLore span");
      later(function () { logo.classList.add("on"); }, 300);
      later(function () { logo.classList.remove("on"); }, 2700);
      later(function () { logo.hidden = true; document.getElementById("introLore").classList.add("on"); spans[0].classList.add("on"); }, 3500);
      later(function () { spans[1].classList.add("on"); }, 5100);
      later(function () { document.getElementById("introLore").classList.add("out"); }, 8000);
      later(showTitle, 8600);
    }
    function skip() {
      if (!started) { return; }
      timers.forEach(clearTimeout); timers = [];
      logo.classList.remove("on"); showTitle();
    }
    function playSong() {
      if (!soundOn) { return Promise.resolve(); }
      song.volume = 0.85;
      try { var pr = song.play(); return pr && pr.then ? pr : Promise.resolve(); } catch (e) { return Promise.reject(e); }
    }
    /* Going into a game cuts the title song off on the spot. */
    window.fadeTitleSong = function () {
      if (song.paused) { return; }
      song.pause(); song.currentTime = 0; song.volume = 0.85;
    };
    window.resumeTitleSong = function () {
      song.pause(); song.currentTime = 0; song.volume = 0.85; playSong().catch(function () {});
      ts.classList.remove("tsIn"); void ts.offsetWidth; ts.classList.add("tsIn");
    };
    if (/[?&]room=/.test(location.search)) { veil.hidden = true; return; }
    tap.hidden = true;
    veil.addEventListener("click", function () {
      if (!started) { playSong().catch(function () {}); run(); } else { skip(); }
    });
    /* On a computer, Space or Enter works the same as clicking "Tap to begin" (and skips the intro). */
    try { window.focus(); } catch (e) {} /* so keys reach the game when it opens inside a frame */
    document.addEventListener("keydown", function (e) {
      if (veil.hidden || veil.classList.contains("gone")) { return; }
      if (e.key !== " " && e.key !== "Enter") { return; }
      e.preventDefault();
      veil.click();
    });
    /* Try to start on its own; browsers that block sound until a tap
       get a quiet "Tap to begin" instead. */
    setTimeout(function () { playSong().then(run, function () { tap.hidden = false; }); }, 0);
  })();
  /* Computer strength. Hard: 3 moves deep + danger look-ahead, always a
     near-best move. Easy: 2 moves deep, no danger look-ahead, and it
     often settles for a decent move instead of the best one. */
  var botDiff = "easy";
  try { var sd0 = localStorage.getItem("spyre_diff"); botDiff = sd0 === "hard" || sd0 === "med" ? sd0 : "easy"; } catch (e) {}
  (function () {
    var box = document.getElementById("tsDiff");
    function paint() { box.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-diff") === botDiff); }); }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) { return; }
      botDiff = b.getAttribute("data-diff");
      try { localStorage.setItem("spyre_diff", botDiff); } catch (err) {}
      paint();
    });
    paint();
  })();
  var musicResume = false;
  (function () {
    var boxes = [document.getElementById("tsMode"), document.getElementById("onMode")];
    function cur() { return !timedMode ? "0" : END_CLOCK_MIN === 10 ? "2" : "1"; }
    function paint() { boxes.forEach(function (box) { box.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-timed") === cur()); }); }); }
    boxes.forEach(function (box) { box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) { return; }
      var v = b.getAttribute("data-timed");
      timedMode = v !== "0"; if (timedMode) { END_CLOCK_MIN = v === "2" ? 10 : 5; }
      try { localStorage.setItem("spyre_timed", v); } catch (err) {}
      paint();
    }); });
    window.paintModes = paint;
    paint();
  })();
  function toMainMenu() {
    closeMenu(); watchMode = false; moveSeq++;
    leavePuzzles();
    if (online) { onlineLeave(); }
    document.getElementById("overShade").hidden = true;
    var fs = document.getElementById("formSel"); if (fs) { fs.value = FORMATION_ID; fs.dispatchEvent(new Event("change")); }
    document.getElementById("titleScreen").hidden = false;
    stopEndTheme();
    if (typeof musicWanted !== "undefined" && musicWanted && audio && audio.on) { setMusic(false); musicWanted = true; musicResume = true; musicEl.textContent = "Music: on"; }
    if (window.resumeTitleSong) { window.resumeTitleSong(); }
  }
  function onTitle() { var t = document.getElementById("titleScreen"); return t && !t.hidden; }
  document.getElementById("mainMenuBtn").addEventListener("click", toMainMenu);

  /* Actions close the menu; toggles (mode, clock, music, sound) stay open
     so you can see the new setting. */
  ["restart", "howto", "movesBtn", "setup", "sim"].forEach(function (id) {
    document.getElementById(id).addEventListener("click", closeMenu);
  });
  var howtoEl = document.getElementById("howtoPanel");
  document.getElementById("howto").addEventListener("click", function () {
    howtoEl.hidden = false; howtoEl.scrollTop = 0;
  });
  var armyEl = document.getElementById("armyPanel"), empressIn = document.getElementById("empressName");
  function drawArmy() {
    var names = myArmyNames();
    document.getElementById("armyRec").textContent = levelLine() + " \u00b7 " + xpTotal() + " XP. " + (army.games
      ? army.games + (army.games === 1 ? " game" : " games") + " \u00b7 " + army.wins + (army.wins === 1 ? " win" : " wins") + " \u00b7 " + (army.points || 0) + " points"
      : "Every piece keeps its own record: takedowns, sacrifices and falls.");
    document.getElementById("armyList").innerHTML = armySlots().filter(function (sl) { return sl.type !== "queen"; })
      .sort(function (a, b) { var sa = army.stats[a.id] || { k: 0 }, sb = army.stats[b.id] || { k: 0 }; return sb.k - sa.k; })
      .map(function (sl) {
        var st = army.stats[sl.id] || { k: 0, f: 0, s: 0 };
        return '<li><span class="ico">' + miniPiece(sl.type, "w") + '</span><span><b>' + NAME[sl.type] +
          " <small>" + homeSq(sl.id, "w") + "</small></b><small>" + statLine(st) + "</small></span></li>";
      }).join("");
  }
  function escHtml(t) { return String(t).replace(/[&<>"]/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]; }); }
  function openArmy(first) {
    document.getElementById("armyTitle").textContent = first ? "What's the name of your Empress?" : "Your army";
    ["empressLabel", "armyRec", "armyList"].forEach(function (id) { document.getElementById(id).hidden = !!first; });
    empressIn.value = army.empress || "";
    empressIn.placeholder = NAME_POOL.queen[Math.floor(Math.random() * NAME_POOL.queen.length)];
    drawArmy(); armyEl.hidden = false; armyEl.scrollTop = 0;
    if (first) { setTimeout(function () { empressIn.focus(); }, 50); }
  }
  function closeArmy() {
    var v = empressIn.value.trim().replace(/\s+/g, " ").slice(0, 16);
    if (!v && !army.empress) { v = empressIn.placeholder; }
    if (v) { army.empress = v; saveArmy(); }
    armyEl.hidden = true; barCache.w = barCache.b = null;
    render(statusEl.textContent, hintEl.textContent);
  }
  document.getElementById("armyBtn").addEventListener("click", function () { closeMenu(); openArmy(false); });
  document.getElementById("armyClose").addEventListener("click", closeArmy);
  empressIn.addEventListener("keydown", function (e) { if (e.key === "Enter") { closeArmy(); } });
  if (!army.empress) { army.empress = NAME_POOL.queen[Math.floor(Math.random() * NAME_POOL.queen.length)]; saveArmy(); }
  document.getElementById("howtoClose").addEventListener("click", function () {
    howtoEl.hidden = true;
  });
  function miniPiece(type, color) {
    return '<span class="piece ' + color + " " + type + '">' + pieceSvg(type) + (/haunted/.test(color) ? pieceSvg(type).replace("<svg ", '<svg class="stoneHalf" ') : "") + "</span>";
  }
  if (document.getElementById("markerKey")) document.getElementById("markerKey").innerHTML = [
    ["dot", "move"], ["ring", "push"], ["ring shoot", "shoot"],
    ["ring pull", "pull"], ["ring swap", "swap"]
  ].map(function (k) {
    return '<span><i><span class="' + k[0] + '"></span></i>' + k[1] + "</span>";
  }).join("");
  /* Each diagram is a 5x5 corner of the board: the piece in White, a
     few example pieces, and the same markers the game shows. Keys are
     "row,col": [marker, piece type, piece color]. */
  var GUIDE = [["queen", [["Never moves on her own.", {"2,2": ["", "queen", "w"]}], ["When the enemy could throw her off next turn, her square turns red: you're cornered. Save her with your other pieces.", {"2,2": ["", "queen", "w", "red"], "2,1": ["", "spear", "b"], "3,2": ["", "highguard", "w"]}], ["Your pieces can push, pull or swap her, but never off the edge.", {"2,2": ["ring swap", "queen", "w"], "3,2": ["", "highguard", "w"]}], ["An enemy arrow can pin her (she pulses red): then your side can't swap, Recall, shove or pull her on your next turn.", {"2,2": ["pinned", "queen", "w"], "4,2": ["", "archer", "b"]}]]], ["highguard", [["Steps 1 square, any direction.", {"1,1": ["dot"], "1,2": ["dot"], "1,3": ["dot"], "2,1": ["dot"], "2,3": ["dot"], "3,1": ["dot"], "3,2": ["dot"], "3,3": ["dot"], "2,2": ["", "highguard", "w"]}], ["Swaps places only with his own Empress beside him.", {"2,2": ["", "highguard", "w"], "3,2": ["ring swap", "queen", "w"]}], ["His shield blocks arrows: he can't be shot or pinned. Anyone can still shove or pull him.", {"2,2": ["", "highguard", "w"], "3,2": ["", "queen", "w"], "0,2": ["", "archer", "b"]}], ["Recall, once per game: he and his Empress trade places from anywhere on the board. Once used, her Recall ring shows grey. Not while pinned or petrified.", {"0,0": ["", "highguard", "w"], "4,4": ["ring swap", "queen", "w"]}], ["Shoves the piece beside him 1 square, any direction.", {"2,2": ["", "highguard", "w"], "1,2": ["ring", "infantry", "b"], "0,2": ["dot"]}]]], ["archer", [["Steps 1 square, any direction.", {"4,2": ["", "archer", "w"], "3,1": ["dot"], "3,2": ["dot"], "3,3": ["dot"], "4,1": ["dot"], "4,3": ["dot"]}], ["Shoots straight or diagonal. The arrow hits the first piece in its way; your own pieces block it.", {"4,2": ["", "archer", "w"], "1,2": ["ring shoot", "spear", "b"], "0,2": ["", "gargoyle", "b"], "2,0": ["ring shoot", "brute", "b"]}], ["The enemy hit is knocked back 1 square and pinned (it pulses red): it can't move on its next turn.", {"4,2": ["", "archer", "w"], "0,2": ["pinned", "brute", "b"]}], ["If something is right behind it, it isn't knocked back, just pinned.", {"4,2": ["", "archer", "w"], "3,1": ["pinned", "brute", "b"], "2,0": ["", "brute", "b"]}], ["Spyre fire: once the Spyre is open, an arrow shot through it turns purple and knocks the target back 2 squares.", {"4,2": ["", "archer", "w"], "2,2": ["", "", "", "gap"], "1,2": ["ring shoot spyreFire", "brute", "b"]}], ["You can shoot a Templar, but his shield laughs it off: he isn't pinned or knocked back, and your turn is spent.", {"4,2": ["", "archer", "w"], "2,2": ["", "highguard", "b"], "1,2": ["", "queen", "b"]}], ["Shoves the piece beside him 1 square, any direction, friend or enemy.", {"2,2": ["", "archer", "w"], "1,2": ["ring", "infantry", "w"], "0,2": ["dot"]}]]], ["mage", [["Steps 1 square, any direction.", {"1,1": ["dot"], "1,2": ["dot"], "1,3": ["dot"], "2,1": ["dot"], "2,3": ["dot"], "3,1": ["dot"], "3,2": ["dot"], "3,3": ["dot"], "2,2": ["", "mage", "w"]}], ["Immune to petrify: the Neverbourne's gaze can't turn him to stone.", {"2,2": ["", "mage", "w"], "2,3": ["", "wraith", "b"]}], ["Raise the dead: select him and tap the arrow above him, then pick one of your fallen pieces. It rises on his square and he is gone.", {"2,2": ["", "mage", "w"]}], ["Any fallen piece can come back, but never the Empress: once she falls, it's over. Not while he's pinned or petrified.", {"2,2": ["", "brute", "w"]}], ["Shoves the piece beside him 1 square, any direction, friend or enemy.", {"2,2": ["", "mage", "w"], "1,2": ["ring", "infantry", "b"], "0,2": ["dot"]}]]], ["gargoyle", [["Steps 1 square, any direction.", {"1,1": ["dot"], "1,2": ["dot"], "1,3": ["dot"], "2,1": ["dot"], "2,3": ["dot"], "3,1": ["dot"], "3,2": ["dot"], "3,3": ["dot"], "2,2": ["", "gargoyle", "w"]}], ["Jumps exactly 2 squares in any straight line, over a piece or not, onto an empty square. Never over the Spyre.", {"2,2": ["", "gargoyle", "w"], "1,2": ["", "infantry", "b"], "0,2": ["dot"], "2,3": ["", "spear", "w"], "2,4": ["dot"], "0,0": ["dot"], "4,2": ["dot"], "4,4": ["dot"], "2,0": ["dot"], "0,4": ["dot"], "4,0": ["dot"]}], ["Pulls a piece: he steps back and it takes his square.", {"2,2": ["", "gargoyle", "w"], "1,2": ["ring pull", "spear", "b"], "3,2": ["dot"]}], ["Shoves the piece beside him 1 square, any direction.", {"2,2": ["", "gargoyle", "w"], "1,2": ["ring", "infantry", "b"], "0,2": ["dot"]}], ["Sacrifice: with the drop right behind him, he falls back and drags the enemy in front of him down too. Only straight back, never from the side.", {"0,1": ["", "", "", "gap"], "0,2": ["", "", "", "gap"], "0,3": ["", "", "", "gap"], "1,2": ["", "gargoyle", "w"], "2,2": ["ring pull", "archer", "b"]}]]], ["wraith", [["Leaps in an L, over anything: 2 squares one way, 1 the other.", {"2,2": ["", "wraith", "w"], "0,1": ["dot"], "0,3": ["dot"], "1,0": ["dot"], "1,4": ["dot"], "3,0": ["dot"], "3,4": ["dot"], "4,1": ["dot"], "4,3": ["dot"]}], ["Enemies straight beside it (not diagonal) turn to stone: they can't move or act until it leaves. The Neverbourne, Mages and the Empress can't be petrified.", {"2,2": ["", "wraith", "w"], "1,2": ["stone", "brute", "b"], "2,3": ["stone", "archer", "b"], "1,1": ["", "infantry", "b"]}], ["A stony mist links it to every piece it holds, and their lower half turns to stone, so you can see whose piece it is and which Neverbourne to deal with.", {"2,2": ["", "wraith", "b"], "2,1": ["stone", "brute", "w"], "3,2": ["stone", "archer", "w"]}], ["Hit it with an arrow and it's pinned: a pinned Neverbourne can't petrify, so everything it held is free until the shooter's next move is done.", {"2,2": ["pinned", "wraith", "b"], "4,2": ["", "archer", "w"], "1,2": ["", "brute", "w"]}], ["It never pushes, pulls or shoots, and can be pushed, pulled and shot like anything.", {"2,2": ["ring", "wraith", "w"], "1,1": ["", "infantry", "b"]}]]], ["infantry", [["Moves 1 or 2 squares in a straight line, any direction. A 2-square move needs the square between to be empty.", {"1,1": ["dot"], "1,2": ["dot"], "1,3": ["dot"], "2,1": ["dot"], "2,3": ["dot"], "3,1": ["dot"], "3,2": ["dot"], "3,3": ["dot"], "2,2": ["", "infantry", "w"]}], ["Charging 2 squares into a piece shoves it 1 square on, and he takes its square.", {"3,2": ["", "infantry", "w"], "1,2": ["ring", "infantry", "b"], "0,2": ["dot"]}], ["Moving 1 square into a piece shoves it 1 square on, any direction.", {"2,2": ["", "infantry", "w"], "1,3": ["ring", "infantry", "b"], "2,1": ["ring", "archer", "w"]}]]], ["brute", [["Steps 1 square, any direction.", {"1,1": ["dot"], "1,2": ["dot"], "1,3": ["dot"], "2,1": ["dot"], "2,3": ["dot"], "3,1": ["dot"], "3,2": ["dot"], "3,3": ["dot"], "2,2": ["", "brute", "w"]}], ["Shoves the piece beside him, or a row of 2, 1 square on. Any direction, friend or enemy.", {"3,2": ["", "brute", "w"], "2,2": ["ring", "infantry", "b"], "1,2": ["", "archer", "b"], "0,2": ["dot"]}]]]];
  function guideMini(m) {
    var cells = "";
    for (var r = 0; r < 5; r++) {
      for (var c = 0; c < 5; c++) {
        var g = m[r + "," + c];
        /* "stone" and "pinned" draw the piece exactly as the game shows it
           (stone texture / red pulse) instead of a marker. */
        var look = g && (g[0] === "stone" ? " haunted" : g[0] === "pinned" ? " pinned" : "");
        cells += '<i' + ((g && g[3]) || look === " haunted" ? ' class="' + ((g && g[3]) || "") + (look === " haunted" ? " stoneTile" : "") + '"' : "") + ">" + (g && g[1] ? miniPiece(g[1], g[2] + (look || "")) : "") +
          (g && g[0] && !look ? '<span class="' + g[0] + '"></span>' : "") + "</i>";
      }
    }
    return '<div class="mini" aria-hidden="true">' + cells + "</div>";
  }
  var GUIDE_LINE = {
    queen: "Your ruler. She never moves on her own, so protect her.",
    highguard: "Her bodyguard. His shield blocks arrows: he can't be shot or pinned. Shoves, swaps only with the Empress, and once per game can Recall her: they trade places from anywhere on the board. Once used, his Recall ring shows grey.",
    infantry: "Spear knight. Moves 1 or 2 squares in a line and charges into enemies.",
    brute: "The muscle. Light Touch: shoves a piece, or a row of two, one square.",
    archer: "Shoots down a line. The target is knocked back and pinned. A Templar's shield laughs arrows off.",
    mage: "Steps 1 square and shoves. Immune to petrify. Raise the dead: he gives his life to bring back one of your fallen pieces onto his square.",
    gargoyle: "Jumps 2 squares over pieces, pulls enemies close, and with the drop right behind him can drag the enemy in front of him down.",
    wraith: "Leaps in an L. Enemies straight beside it turn half to stone, linked to it by a stony mist.",
    wall: "A moving shield. Stops arrows, and enemies can never move it."
  };
  var GUIDE_ORDER = ["queen", "highguard", "infantry", "brute", "archer", "mage", "gargoyle", "wraith"];
  var GUIDE_MAP = {}; GUIDE.forEach(function (g) { GUIDE_MAP[g[0]] = g[1]; });
  document.getElementById("pieceList").innerHTML = GUIDE_ORDER.map(function (t) {
    var moves = (GUIDE_MAP[t] || []).map(function (mv) {
      var m = {}; Object.keys(mv[1]).forEach(function (k) { var v = mv[1][k].slice(); if (v[1] === "spear") { v[1] = "infantry"; } m[k] = v; });
      return [mv[0], m];
    });
    return "<details class=\"pc\"><summary><span class=\"ico\">" + miniPiece(t, "w") + "</span><span class=\"pc-t\"><b>" + NAME[t] +
      "</b><small>" + GUIDE_LINE[t] + "</small></span></summary><ul class=\"moves\">" +
      moves.map(function (mv) { return "<li>" + guideMini(mv[1]) + "<span>" + mv[0] + "</span></li>"; }).join("") +
      "</ul></details>";
  }).join("");
  document.getElementById("actList").innerHTML = [
    ["shove", "Shove", "Push the piece beside you one square. Off the edge, it's out."],
    ["pull", "Pull", "Gargoyle only: he steps back and drags the piece into his square."],
    ["sacrifice", "Sacrifice", "Gargoyle with the drop right behind him: he falls back and takes the enemy in front with him."],
    ["swap", "Swap", "Templar only: he trades places with his Empress beside him."],
    ["shoot", "Shoot", "Birdsong: fire at the piece beside her instead of shoving it."],
    ["recall", "Recall", "Templar, once per game: he and his Empress trade places from anywhere. Used up? The ring goes grey."]
  ].map(function (a) {
    var ic = a[0] === "dot" ? "<span class=\"act-dot\"></span>" : ACT_ICON[a[0]];
    return "<div class=\"act\"><span class=\"act-ic\">" + ic + "</span><span><b>" + a[1] + "</b><small>" + a[2] + "</small></span></div>";
  }).join("");

  /* ---- piece sounds: modeled in code, no files ----
     Each sound is built like the real thing: a sharp contact click, the
     ring of a heavy stone/wood body (a few inharmonic partials), and a low
     thud, through a small room. Every play is detuned a little so repeats
     never sound identical. Pushes add a scrape and a second landing;
     shots add a bowstring snap; a fall is a whoosh into the drop and a
     distant thud far below; game end is a deep gong; the crumbling edge
     is a long rumble of rock. */
  /* Sound starts on; turning it off is remembered on this device. */
  var soundOn = true, sfx = null;
  try { soundOn = localStorage.getItem("spyre_sound") !== "off"; } catch (e) {}
  function sfxCtx() {
    if (!sfx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) { return null; }
      var ctx = new Ctx();
      var outG = ctx.createGain(); outG.gain.value = 0.9;
      var comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 4;
      outG.connect(comp); comp.connect(ctx.destination);
      function hall(sec, pow) {
        var n = Math.floor(ctx.sampleRate * sec), ib = ctx.createBuffer(2, n, ctx.sampleRate);
        for (var ch = 0; ch < 2; ch++) {
          var d = ib.getChannelData(ch);
          for (var i = 0; i < n; i++) { d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, pow); }
        }
        var cv = ctx.createConvolver(); cv.buffer = ib; cv.connect(outG); return cv;
      }
      var noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
      var nd = noiseBuf.getChannelData(0);
      for (var j = 0; j < nd.length; j++) { nd[j] = Math.random() * 2 - 1; }
      sfx = { ctx: ctx, out: outG, room: hall(0.6, 3), abyss: hall(3.5, 2), noise: noiseBuf };
    }
    if (sfx.ctx.state !== "running" && !document.hidden) { sfx.ctx.resume(); }
    return sfx;
  }
  function send(S, node, dry, room, abyss) {
    [[S.out, dry], [S.room, room], [S.abyss, abyss || 0]].forEach(function (d) {
      if (!d[1]) { return; }
      var g = S.ctx.createGain(); g.gain.value = d[1]; node.connect(g); g.connect(d[0]);
    });
  }
  function noiseSrc(S, t, dur) {
    var src = S.ctx.createBufferSource(); src.buffer = S.noise;
    src.start(t, Math.random() * 2, dur + 0.05); return src;
  }
  function env(S, t, peak, attack, decay) {
    var g = S.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    return g;
  }
  /* A heavy piece set down on stone. pitch ~1, vol 0..1. */
  function contact(S, t, pitch, vol, wet) {
    var ctx = S.ctx, p = pitch * (0.96 + Math.random() * 0.08);
    var click = noiseSrc(S, t, 0.03), hp = ctx.createBiquadFilter();
    hp.type = "highpass"; hp.frequency.value = 1800;
    var cg = env(S, t, vol * 0.35, 0.001, 0.018);
    click.connect(hp); hp.connect(cg); send(S, cg, 1, 0.3, wet);
    [[1, 1, 0.11], [2.32, 0.45, 0.07], [4.25, 0.25, 0.045], [6.63, 0.12, 0.03]].forEach(function (m) {
      var o = ctx.createOscillator(); o.frequency.value = 210 * p * m[0];
      var g = env(S, t, vol * 0.16 * m[1], 0.002, m[2] * 1.4);
      o.connect(g); send(S, g, 1, 0.35, wet); o.start(t); o.stop(t + m[2] * 1.5 + 0.05);
    });
    var th = ctx.createOscillator(); th.frequency.setValueAtTime(95 * p, t);
    th.frequency.exponentialRampToValueAtTime(55 * p, t + 0.08);
    var tg = env(S, t, vol * 0.55, 0.003, 0.09);
    th.connect(tg); send(S, tg, 1, 0.2, wet); th.start(t); th.stop(t + 0.15);
  }
  /* Stone dragged on stone. */
  function scrape(S, t, dur, vol) {
    var ctx = S.ctx, src = noiseSrc(S, t, dur), bp = ctx.createBiquadFilter();
    bp.type = "bandpass"; bp.Q.value = 1.4;
    bp.frequency.setValueAtTime(1100, t); bp.frequency.linearRampToValueAtTime(600, t + dur);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol * 0.22, t + 0.02);
    g.gain.setValueAtTime(vol * 0.18, t + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp); bp.connect(g); send(S, g, 1, 0.4);
  }
  /* Bowstring: a taut snap, then the arrow's hiss. */
  function bowstring(S, t) {
    var ctx = S.ctx, o = ctx.createOscillator();
    o.type = "triangle"; o.frequency.setValueAtTime(190, t);
    o.frequency.exponentialRampToValueAtTime(120, t + 0.12);
    var g = env(S, t, 0.28, 0.002, 0.14);
    o.connect(g); send(S, g, 1, 0.3); o.start(t); o.stop(t + 0.2);
    var h = noiseSrc(S, t + 0.01, 0.12), bp = ctx.createBiquadFilter();
    bp.type = "bandpass"; bp.frequency.setValueAtTime(5000, t); bp.frequency.linearRampToValueAtTime(2500, t + 0.12); bp.Q.value = 2;
    var hg = env(S, t + 0.01, 0.12, 0.01, 0.1); h.connect(bp); bp.connect(hg); send(S, hg, 1, 0.3);
  }
  /* Over the edge: a falling whoosh, then a thud far below. */
  function fall(S, t) {
    var ctx = S.ctx, src = noiseSrc(S, t, 0.9), bp = ctx.createBiquadFilter();
    bp.type = "bandpass"; bp.Q.value = 2.2;
    bp.frequency.setValueAtTime(1600, t); bp.frequency.exponentialRampToValueAtTime(220, t + 0.85);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.2, t + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    src.connect(bp); bp.connect(g); send(S, g, 0.8, 0.2, 0.5);
    contact(S, t + 0.95, 0.45, 0.45, 0.9);
    contact(S, t + 1.08, 0.6, 0.12, 0.9);
  }
  /* Deep gong for the end of a game. */
  function gong(S, t) {
    var ctx = S.ctx;
    [[1, 0.5, 6], [2.01, 0.25, 4.5], [2.76, 0.22, 3.6], [4.07, 0.12, 2.6], [5.43, 0.07, 2]].forEach(function (m) {
      var o = ctx.createOscillator(); o.frequency.value = 73.4 * m[0];
      var g = env(S, t, m[1] * 0.35, 0.01, m[2]);
      o.connect(g); send(S, g, 0.7, 0.2, 0.7); o.start(t); o.stop(t + m[2] + 0.1);
    });
    contact(S, t, 0.35, 0.6, 0.6);
  }
  /* The edge giving way: rumble plus tumbling rock. */
  function rumble(S, t) {
    var ctx = S.ctx, src = noiseSrc(S, t, 2.6), lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = 160;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.9, t + 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
    src.connect(lp); lp.connect(g); send(S, g, 1, 0.3, 0.6);
    for (var i = 0; i < 9; i++) {
      contact(S, t + 0.1 + Math.random() * 1.6, 0.35 + Math.random() * 0.5, 0.25 + Math.random() * 0.3, 0.7);
    }
  }
  /* ---- one sound per action ---- */
  function tone(S, t, type, f0, f1, dur, vol, dry, room, abyss) {
    var o = S.ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) { o.frequency.exponentialRampToValueAtTime(f1, t + dur); }
    var g = env(S, t, vol, 0.004, dur);
    o.connect(g); send(S, g, dry, room, abyss || 0); o.start(t); o.stop(t + dur + 0.05);
  }
  function hiss(S, t, dur, type, f0, f1, q, vol, room, abyss) {
    var src = noiseSrc(S, t, dur), f = S.ctx.createBiquadFilter();
    f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    var g = env(S, t, vol, Math.min(0.03, dur / 3), dur);
    src.connect(f); f.connect(g); send(S, g, 1, room, abyss || 0);
  }
  /* Struck metal: inharmonic partials, short ring. */
  function metal(S, t, base, vol, ring) {
    [[1, 1], [2.76, 0.6], [5.4, 0.35], [8.93, 0.2]].forEach(function (m) {
      tone(S, t, "sine", base * m[0], base * m[0], ring * (1.2 - m[1] * 0.3), vol * m[1] * 0.12, 1, 0.4);
    });
    hiss(S, t, 0.03, "highpass", 4000, 3000, 0.7, vol * 0.25, 0.2);
  }
  function chimeNote(S, t, f, vol) {
    tone(S, t, "sine", f, f, 1.1, vol * 0.16, 0.8, 0.5);
    tone(S, t, "sine", f * 2.01, f * 2.01, 0.6, vol * 0.05, 0.8, 0.5);
  }
  /* Footsteps, one voice per piece. */
  function stepSound(S, t, type, move) {
    var dist = Math.max(Math.abs(move.toR - move.fromR), Math.abs(move.toC - move.fromC));
    if (type === "infantry") { contact(S, t, 1.05, 0.45, 0); metal(S, t + 0.01, 620, 0.5, 0.18); }
    else if (type === "brute") { contact(S, t, 0.55, 0.85, 0.15); }
    else if (type === "highguard") { contact(S, t, 0.8, 0.6, 0); metal(S, t + 0.02, 330, 0.35, 0.3); }
    else if (type === "spear") {
      if (dist === 2) { hiss(S, t, 0.22, "bandpass", 900, 3200, 1.5, 0.25, 0.3); contact(S, t + 0.2, 1.15, 0.5, 0); }
      else { contact(S, t, 1.25, 0.4, 0); }
    }
    else if (type === "archer") { contact(S, t, 1.4, 0.3, 0); hiss(S, t, 0.06, "bandpass", 2400, 1800, 2, 0.06, 0.1); }
    else if (type === "gargoyle") {
      if (move.jump) {
        hiss(S, t, 0.12, "lowpass", 900, 400, 1, 0.35, 0.2);
        hiss(S, t + 0.16, 0.12, "lowpass", 900, 400, 1, 0.3, 0.2);
        contact(S, t + 0.34, 0.65, 0.6, 0.2);
      } else { hiss(S, t, 0.1, "lowpass", 800, 350, 1, 0.25, 0.2); contact(S, t + 0.08, 0.7, 0.45, 0); }
    }
    else if (type === "wall") { scrape(S, t, 0.35, 1); contact(S, t + 0.3, 0.55, 0.7, 0.1); }
    else if (type === "queen") { chimeNote(S, t, 659, 0.8); chimeNote(S, t + 0.09, 880, 0.6); contact(S, t, 1.3, 0.25, 0); }
    else { contact(S, t, 1, 0.55, 0); }
  }
  /* Pushes: the pusher's own blow, then the shoved piece sliding. */
  function pushSound(S, t, type) {
    if (type === "brute") { tone(S, t, "sine", 120, 60, 0.15, 0.5, 1, 0.2); contact(S, t, 0.5, 0.9, 0.2); }
    else if (type === "spear") { hiss(S, t, 0.08, "highpass", 2500, 5000, 1, 0.3, 0.1); contact(S, t + 0.06, 1.2, 0.55, 0); }
    else if (type === "infantry") { metal(S, t, 540, 0.6, 0.25); contact(S, t, 0.9, 0.55, 0); }
    else if (type === "gargoyle") { contact(S, t, 0.7, 0.5, 0); }
    else if (type === "wall") { contact(S, t, 0.5, 0.75, 0.1); }
    else { contact(S, t, 0.85, 0.6, 0); }
    scrape(S, t + 0.05, 0.18, 0.7);
  }
  /* Gargoyle pull: a rattling chain, then the drag. */
  function chain(S, t) {
    for (var i = 0; i < 6; i++) { metal(S, t + i * 0.035, 1500 + Math.random() * 900, 0.35, 0.06); }
    scrape(S, t + 0.2, 0.25, 0.8);
    contact(S, t + 0.42, 0.8, 0.4, 0);
  }
  /* Gargoyle over the cliff: a stone shriek. */
  function shriek(S, t) {
    tone(S, t, "sawtooth", 900, 300, 0.5, 0.06, 0.6, 0.4, 0.3);
    tone(S, t, "sawtooth", 1340, 420, 0.5, 0.04, 0.6, 0.4, 0.3);
    hiss(S, t, 0.4, "bandpass", 3000, 800, 3, 0.12, 0.3);
  }
  /* Templar and Empress trade places: two bells. */
  function swapSound(S, t) { chimeNote(S, t, 523, 0.9); chimeNote(S, t + 0.12, 784, 0.9); contact(S, t + 0.1, 0.9, 0.3, 0); }
  /* Cornered: a low two-note warning horn. */
  function cornerHorn(S, t) {
    [[147, 0], [139, 0.28]].forEach(function (n) {
      var o = S.ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = n[0];
      var lp = S.ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 700;
      var g = S.ctx.createGain(), st = t + n[1];
      g.gain.setValueAtTime(0.0001, st); g.gain.linearRampToValueAtTime(0.14, st + 0.05);
      g.gain.setValueAtTime(0.12, st + 0.22); g.gain.exponentialRampToValueAtTime(0.0001, st + 0.5);
      o.connect(lp); lp.connect(g); send(S, g, 1, 0.4, 0.3); o.start(st); o.stop(st + 0.55);
    });
  }
  /* The tower breaking: a crack, a deep boom, the long rumble, debris. */
  function collapseSound(S, t) {
    hiss(S, t, 0.12, "highpass", 1500, 900, 0.5, 0.8, 0.4, 0.4);
    hiss(S, t + 0.05, 0.25, "bandpass", 2400, 500, 1.2, 0.4, 0.4, 0.4);
    tone(S, t + 0.08, "sine", 70, 28, 1.6, 0.9, 1, 0.3, 0.8);
    rumble(S, t + 0.15);
    for (var i = 0; i < 6; i++) { fall(S, t + 0.4 + i * 0.22 + Math.random() * 0.1); }
  }
  /* Warning tick when the stripes appear, 5 moves before the collapse. */
  function warnSound(S, t, level) {
    var v = 0.35 + level * 0.65;
    tone(S, t, "sine", 55, 45, 1.2, 0.5 * v, 1, 0.3, 0.6);
    hiss(S, t + 0.05, 0.9, "lowpass", 300, 120, 1, 0.3 * v, 0.3, 0.5);
    var bits = 1 + Math.round(level * 4);
    for (var i = 0; i < bits; i++) { contact(S, t + 0.25 + i * 0.12 + Math.random() * 0.05, 0.4 + Math.random() * 0.3, 0.2 * v, 0.8); }
  }
  /* Heavy Shove impact: a deep boom, a grinding scrape and a rattle of stone. */
  var HEAVY_HIT = 260; /* ms from the start of the move to the impact */
  /* Fat Foot: stone cracking and a spill of rubble tumbling down the hole. */
  function crashSound(S, t) {
    var ctx = S.ctx, sr = ctx.sampleRate, n = Math.floor(sr * 1.3), buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) {
      var tt = i / sr, env = Math.exp(-tt * 7) * 0.9 + Math.exp(-tt * 2.2) * 0.25;
      d[i] = (Math.random() * 2 - 1) * env;
    }
    /* little stones knocking as they fall */
    for (var k = 0; k < 26; k++) {
      var at = Math.floor(sr * (0.05 + Math.pow(Math.random(), 1.6) * 1.1)), amp = 0.9 * (1 - at / n), f = 900 + Math.random() * 2600;
      for (var j = 0; j < sr * 0.03 && at + j < n; j++) { d[at + j] += Math.sin(2 * Math.PI * f * j / sr) * amp * Math.exp(-j / (sr * 0.006)); }
    }
    var src = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = buf; lp.type = "lowpass"; lp.frequency.setValueAtTime(5200, t); lp.frequency.exponentialRampToValueAtTime(900, t + 1.2);
    g.gain.value = 0.42; src.connect(lp); lp.connect(g); g.connect(S.out); src.start(t);
    contact(S, t, 0.7, 0.8, 0);
  }
  function heavySound(S, t) {
    tone(S, t, "sine", 72, 34, 0.9, 0.85, 1, 0.3, 0.4);
    tone(S, t, "triangle", 120, 60, 0.25, 0.35, 1, 0.3);
    contact(S, t, 0.5, 0.9, 0);
    scrape(S, t + 0.04, 0.42, 0.9);
    hiss(S, t + 0.02, 0.6, "lowpass", 500, 140, 1, 0.45, 0.3, 0.4);
    for (var i = 0; i < 6; i++) { contact(S, t + 0.12 + i * 0.07 + Math.random() * 0.04, 0.3 + Math.random() * 0.3, 0.18, 0.8); }
  }
  /* Fire: a roaring whoosh and crackling embers. */
  function burnSound(S, t) {
    hiss(S, t, 0.5, "bandpass", 400, 1400, 0.8, 0.5, 0.3, 0.2);
    hiss(S, t + 0.2, 1.4, "lowpass", 900, 300, 0.7, 0.35, 0.3, 0.3);
    for (var i = 0; i < 14; i++) {
      hiss(S, t + 0.1 + Math.random() * 1.4, 0.02, "highpass", 3000 + Math.random() * 3000, 2500, 1, 0.25 + Math.random() * 0.2, 0.2);
    }
  }
  function playSound(move, fallen, ended, crumbled, moverType) {
    if (!soundOn) { return; }
    var S = sfxCtx();
    if (!S) { return; }
    var t = S.ctx.currentTime + 0.01, k = move.kind;
    /* One sound per kind of action: every move sounds the same, every
       push the same, every pull the same; arrows have their own. */
    if (k === "move" || k === "swap") { contact(S, t, 1, 0.55, 0); }
    else if (k === "shoot") { voice("bird"); contact(S, t + 0.09, 0.9, 0.45, 0); }
    else if (k === "pull" || k === "sacrifice") { chain(S, t); }
    else if (k === "raise") { /* the beam has its own sound (recallFx) */ }
    else if (k === "push" && move.heavy) { heavySound(S, t + HEAVY_HIT / 1000); voice("heave"); }
    else if (k === "stomp") { heavySound(S, t + 0.06); crashSound(S, t + 0.1); }
    else if (k === "cleanse") { chimeNote(S, t, 880, 0.9); chimeNote(S, t + 0.08, 1318.5, 0.7); chimeNote(S, t + 0.16, 1760, 0.5); }
    else { contact(S, t, 0.85, 0.6, 0); scrape(S, t + 0.05, 0.18, 0.7); }
    if (fallen) { fall(S, t + 0.18 + (move.heavy ? HEAVY_HIT / 1000 : 0)); }
    if (crumbled) { collapseSound(S, t + 0.3); }
    if (ended) { var gt = t + (crumbled ? 2.2 : fallen ? 1.3 : 0.5); endTheme(S, gt); }
  }
  /* Game over: Bobby's "The Empress Has Fallen" theme (decoded once). */
  /* The end theme lives in assets/music/end-theme.mp3; fetched once at load. */
  var END_THEME_RAW = (typeof fetch === "function") ? fetch("assets/music/end-theme.mp3").then(function (r) { return r.arrayBuffer(); }).catch(function () { return null; }) : null;;
  var endBuf = null, endLoading = false;
  function loadEndTheme(S, then) {
    if (endBuf) { then(endBuf); return; }
    if (endLoading) { return; }
    endLoading = true;
    try {
      if (!END_THEME_RAW) { endLoading = false; return; }
      END_THEME_RAW.then(function (ab) {
        if (!ab) { endLoading = false; return; }
        S.ctx.decodeAudioData(ab.slice(0), function (b) { endBuf = b; endLoading = false; then(b); }, function () { endLoading = false; });
      });
    } catch (e) { endLoading = false; }
  }
  var endSrc = null, endOut = null;
  function endTheme(S, t) {
    stopIntro();
    /* Let the gameplay music fade out first, then the ending song starts. */
    if (mus.playing) { musicStop(S, 2.5); t = Math.max(t, S.ctx.currentTime + 2.7); }
    loadEndTheme(S, function (b) {
      if (onTitle()) { return; } /* left for the menu before it started */
      if (endSrc) { try { endSrc.stop(); } catch (e) {} }
      var src = S.ctx.createBufferSource(); src.buffer = b;
      /* Dec 21 ending (10 s): it is quieter than the old one, so it is lifted
         and caught by a limiter. Each death rolls its reverb at random:
         none, some, a lot, or drenched (mostly wet, long hall). */
      var ctx = S.ctx, g = ctx.createGain(); g.gain.value = 1.4;
      var lim = ctx.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 2; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.25;
      var out = ctx.createGain(); lim.connect(out); out.connect(ctx.destination); endOut = out;
      /* dry stays (near) full on every roll so the first note always hits; the reverb only adds on top (no fade-in feel) */
      var V = [{ dry: 1, wet: 0, len: 0 }, { dry: 1, wet: 0.3, len: 2.4, k: 2 }, { dry: 1, wet: 0.6, len: 4.5, k: 1.5 }, { dry: 0.9, wet: 0.95, len: 8, k: 1.1 }][Math.floor(Math.random() * 4)];
      var dry = ctx.createGain(); dry.gain.value = V.dry; src.connect(g); g.connect(dry); dry.connect(lim);
      if (V.wet) {
        var len = V.len * (0.85 + Math.random() * 0.3), sr = ctx.sampleRate, n = Math.floor(sr * len), pre = Math.floor(sr * 0.03), ir = ctx.createBuffer(2, n, sr);
        for (var ch = 0; ch < 2; ch++) { var d = ir.getChannelData(ch), sm = 0; for (var i = pre; i < n; i++) { sm = sm * 0.35 + (Math.random() * 2 - 1) * 0.65; d[i] = sm * Math.pow(1 - (i - pre) / (n - pre), V.k); } }
        var cv = ctx.createConvolver(); cv.buffer = ir;
        var tone = ctx.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 4500 + Math.random() * 4000;
        var wet = ctx.createGain(); wet.gain.value = V.wet;
        g.connect(cv); cv.connect(tone); tone.connect(wet); wet.connect(lim);
      }
      src.start(Math.max(t, ctx.currentTime)); endSrc = src;
    });
  }
  function stopEndTheme() {
    if (endSrc) { try { endSrc.stop(); } catch (e) {} endSrc = null; }
    /* fade the reverb tail too, so a drenched ending doesn't ring on into the menu */
    if (endOut) { try { var n = endOut.context.currentTime; endOut.gain.cancelScheduledValues(n); endOut.gain.setValueAtTime(endOut.gain.value, n); endOut.gain.linearRampToValueAtTime(0, n + 0.3); } catch (e) {} endOut = null; }
    stopIntro();
  }
  /* Intro: "The Empress Has Fallen" played backwards as each game begins,
     swelling up toward the first move. */
  var introBuf = null, introSrc = null, introGain = null, introHall = null;
  function stopIntro() {
    if (introSrc) { var s0 = introSrc, g0 = introGain; introSrc = null;
      try { var n = g0.context.currentTime; g0.gain.cancelScheduledValues(n); g0.gain.setValueAtTime(g0.gain.value, n); g0.gain.linearRampToValueAtTime(0, n + 0.4); s0.stop(n + 0.45); } catch (e) {} }
  }
  var INTRO_ON = false; /* the backwards game-start song is off for now (may come back later) */
  function introTheme() {
    if (window.fadeTitleSong) { window.fadeTitleSong(); }
    if (!soundOn || !INTRO_ON) { return; }
    var S = sfxCtx(); if (!S) { return; }
    function play(rb) {
      stopIntro();
      if (onTitle()) { return; }
      var src = S.ctx.createBufferSource(); src.buffer = rb;
      var g = S.ctx.createGain(), t = S.ctx.currentTime + 0.05;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.8, t + 0.6);
      /* Drenched in a huge cathedral reverb: mostly wet, a little dry. */
      if (!introHall) {
        var sr = S.ctx.sampleRate, n = Math.floor(sr * 6.5), ib = S.ctx.createBuffer(2, n, sr), pre = Math.floor(sr * 0.045);
        for (var ch = 0; ch < 2; ch++) { var d = ib.getChannelData(ch); for (var i = pre; i < n; i++) { d[i] = (Math.random() * 2 - 1) * Math.pow(1 - (i - pre) / (n - pre), 1.7); } }
        introHall = S.ctx.createConvolver(); introHall.buffer = ib;
        var wet = S.ctx.createGain(); wet.gain.value = 0.9; introHall.connect(wet); wet.connect(S.ctx.destination);
      }
      var dry = S.ctx.createGain(); dry.gain.value = 0.6;
      src.connect(g); g.connect(dry); dry.connect(S.ctx.destination); g.connect(introHall); src.start(t);
      introSrc = src; introGain = g;
      src.onended = function () { if (introSrc === src) { introSrc = null; } };
    }
    if (introBuf) { play(introBuf); return; }
    loadEndTheme(S, function (b) {
      var rb = S.ctx.createBuffer(b.numberOfChannels, b.length, b.sampleRate);
      for (var ch = 0; ch < b.numberOfChannels; ch++) {
        var src = b.getChannelData(ch), dst = rb.getChannelData(ch), n = src.length;
        for (var i = 0; i < n; i++) { dst[i] = src[n - 1 - i]; }
      }
      introBuf = rb; play(rb);
    });
  }
  /* Game over: a pipe organ plays a short, dark cadence.
     D minor, B-flat, A minor, then a low D minor held into the hall. */
  function organ(S, t) {
    var chords = [[50, 53, 57, 62], [46, 50, 53, 58], [45, 48, 52, 57], [38, 45, 50, 53, 57]];
    var lens = [0.6, 0.6, 0.6, 1.5];
    var stops = [[0.5, 0.32], [1, 0.5], [2, 0.26], [3, 0.12], [4, 0.09], [6, 0.04]]; /* 16', 8', 4', 2 2/3', 2', 1 1/3' */
    var bus = S.ctx.createGain(); bus.gain.value = 1;
    var lp = S.ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2600;
    bus.connect(lp); send(S, lp, 0.55, 0.35, 0.7);
    /* Tremulant: a slow wobble in volume, like real organ pipes. */
    var lfo = S.ctx.createOscillator(), lg = S.ctx.createGain();
    lfo.frequency.value = 5.2; lg.gain.value = 0.08; lfo.connect(lg); lg.connect(bus.gain);
    var total = lens.reduce(function (a, b) { return a + b; }, 0);
    lfo.start(t); lfo.stop(t + total + 2.5);
    var at = t;
    chords.forEach(function (ch, i) {
      var len = lens[i], last = i === chords.length - 1, rel = last ? 1.8 : 0.12;
      ch.forEach(function (m) {
        var f = 440 * Math.pow(2, (m - 69) / 12);
        stops.forEach(function (st) {
          var o = S.ctx.createOscillator(); o.type = "sine"; o.frequency.value = f * st[0];
          var g = S.ctx.createGain();
          var v = st[1] * 0.11;
          g.gain.setValueAtTime(0.0001, at);
          g.gain.exponentialRampToValueAtTime(v, at + 0.05);
          g.gain.setValueAtTime(v, at + len);
          g.gain.exponentialRampToValueAtTime(0.0001, at + len + rel);
          o.connect(g); g.connect(bus); o.start(at); o.stop(at + len + rel + 0.05);
        });
      });
      at += len;
    });
  }

  /* ---- Stingers for the big moments ----
     doomHit: one brutal hit for every big moment. A crack, a sub-bass
     drop, a dissonant low cluster slammed through a closing filter, a
     gong, and a thin screech left hanging in the abyss.
     cornerDread: Cornered gets its own. A heartbeat, a tolling bell, and
     strings that tremble and climb. */
  function sawCluster(S, t, freqs, vol, dur, f0, f1, abyss) {
    var lp = S.ctx.createBiquadFilter(); lp.type = "lowpass";
    lp.frequency.setValueAtTime(f0, t); lp.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.8);
    var g = env(S, t, vol, 0.005, dur);
    lp.connect(g); send(S, g, 1, 0.3, abyss);
    freqs.forEach(function (f) {
      var o = S.ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = f;
      o.connect(lp); o.start(t); o.stop(t + dur + 0.1);
    });
  }
  function doomHit(S, t) {
    /* A body blow and a sword clang, ringing into the hall. */
    tone(S, t, "sine", 150, 46, 0.14, 1.0, 1, 0.35, 0.4);
    hiss(S, t, 0.08, "lowpass", 1100, 200, 0.7, 0.9, 0.3, 0.3);
    hiss(S, t + 0.004, 0.05, "highpass", 6500, 3500, 0.7, 0.55, 0.4, 0.5);
    [[1, 1], [1.007, 0.8], [2.61, 0.7], [4.43, 0.5], [6.12, 0.35], [8.9, 0.2]].forEach(function (m) {
      tone(S, t + 0.004, "sine", 820 * m[0], 820 * m[0] * 0.995, 0.5 * (1.15 - m[1] * 0.3), 0.11 * m[1], 0.9, 0.45, 0.65);
    });
    tone(S, t + 0.004, "sawtooth", 69.3, 65.4, 0.16, 0.12, 0.8, 0.3, 0.5);
  }
  /* Your own win: a lighter, brighter clang, no heavy body blow. */
  function smallHit(S, t) {
    hiss(S, t, 0.035, "highpass", 6500, 3800, 0.7, 0.35, 0.35, 0.3);
    [[1, 1], [2.61, 0.6], [4.43, 0.4], [6.12, 0.25]].forEach(function (m) {
      tone(S, t, "sine", 1240 * m[0], 1240 * m[0] * 0.996, 0.3 * (1.15 - m[1] * 0.3), 0.06 * m[1], 0.9, 0.4, 0.4);
    });
    tone(S, t, "sine", 180, 90, 0.08, 0.35, 1, 0.2, 0.1);
  }
  /* Ascended: a slow little harp noodle that climbs, turns, and lands on a
     shimmering chord, with a soft choir breath underneath. */
  function harpNote(S, t, f, vol, ring) {
    tone(S, t, "sine", f, f, ring, vol * 0.16, 0.7, 0.4, 0.6);
    tone(S, t, "triangle", f * 2, f * 2, ring * 0.45, vol * 0.05, 0.7, 0.4, 0.6);
    tone(S, t, "sine", f * 3.01, f * 3.01, ring * 0.25, vol * 0.025, 0.6, 0.4, 0.6);
  }

  /* Ascended: one sound, not a tune. A rising shimmer pulls in, then a
     single bright chord blooms with a bell on top and rings out. */
  /* Recall: a holy blade-ring. A fast "shhing" like a sword drawn along
     metal (bright noise sweeping up), a ringing steel strike with bell-like
     partials, and a short, bright chord of light that rings out in a hall. */
  function angelLight(S, t) {
    var ctx = S.ctx, sr = ctx.sampleRate;
    if (!S.cathedral) {
      var n = Math.floor(sr * 2.6), ib = ctx.createBuffer(2, n, sr);
      for (var ch = 0; ch < 2; ch++) {
        var d = ib.getChannelData(ch);
        for (var q = 0; q < n; q++) { d[q] = (Math.random() * 2 - 1) * Math.pow(1 - q / n, 3); }
      }
      S.cathedral = ctx.createConvolver(); S.cathedral.buffer = ib;
      var cg = ctx.createGain(); cg.gain.value = 0.8; S.cathedral.connect(cg); cg.connect(S.out);
    }
    var bus = ctx.createGain(); bus.gain.value = 1;
    var dry = ctx.createGain(); dry.gain.value = 0.9; bus.connect(dry); dry.connect(S.out);
    var wet = ctx.createGain(); wet.gain.value = 0.55; bus.connect(wet); wet.connect(S.cathedral);
    /* the slice: bright noise sweeping up fast */
    var nb = ctx.createBuffer(1, Math.floor(sr * 0.3), sr), nd = nb.getChannelData(0);
    for (var i = 0; i < nd.length; i++) { nd[i] = Math.random() * 2 - 1; }
    var ns = ctx.createBufferSource(); ns.buffer = nb;
    var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 2.5;
    bp.frequency.setValueAtTime(2500, t); bp.frequency.exponentialRampToValueAtTime(11000, t + 0.16);
    var ng = ctx.createGain(); ng.gain.setValueAtTime(0.0001, t); ng.gain.linearRampToValueAtTime(0.55, t + 0.02); ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    ns.connect(bp); bp.connect(ng); ng.connect(bus); ns.start(t); ns.stop(t + 0.3);
    /* the steel ring: inharmonic partials, instant attack, quick shimmering decay */
    var hit = t + 0.11;
    [[2217, 0.16, 1.1], [3406, 0.12, 0.9], [4790, 0.09, 0.7], [6233, 0.06, 0.55], [8120, 0.04, 0.4]].forEach(function (pt, k2) {
      [-6, 6].forEach(function (c) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine"; o.frequency.value = pt[0] * Math.pow(2, c / 1200);
        g.gain.setValueAtTime(0.0001, hit);
        g.gain.linearRampToValueAtTime(pt[1], hit + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, hit + pt[2]);
        o.connect(g); g.connect(bus); o.start(hit); o.stop(hit + pt[2] + 0.05);
      });
    });
    /* the light: a short, bright major chord that blooms and fades */
    [587.33, 880, 1174.66, 1479.98, 1760].forEach(function (f, k3) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = k3 < 2 ? "triangle" : "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, hit);
      g.gain.linearRampToValueAtTime(0.07 - k3 * 0.008, hit + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, hit + 0.9);
      o.connect(g); g.connect(bus); o.start(hit); o.stop(hit + 1);
    });
  }
  /* Raise the dead: a low dark swell and a minor shimmer while he dissolves,
     then a deep rumble as the piece breaks out of the ground. */
  /* Raise: Bobby's Rise clip through a long reverb (dry + wet). Decoded once. */
  var RISE_RAW = (typeof fetch === "function") ? fetch("assets/voice/rise.mp3").then(function (r) { return r.arrayBuffer(); }).catch(function () { return null; }) : null;
  var riseBuf = null, riseIR = null;
  function riseSound(S, t) {
    var ctx = S.ctx;
    function play(buf) {
      if (!riseIR) {
        var n = Math.floor(ctx.sampleRate * 3.2), pre = Math.floor(ctx.sampleRate * 0.025); riseIR = ctx.createBuffer(2, n, ctx.sampleRate);
        for (var ch = 0; ch < 2; ch++) { var d = riseIR.getChannelData(ch), sm = 0; for (var i = pre; i < n; i++) { sm = sm * 0.4 + (Math.random() * 2 - 1) * 0.6; d[i] = sm * Math.pow(1 - (i - pre) / (n - pre), 1.6); } }
      }
      var src = ctx.createBufferSource(); src.buffer = buf;
      var dry = ctx.createGain(); dry.gain.value = 0.55;
      var cv = ctx.createConvolver(); cv.buffer = riseIR;
      var tone = ctx.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 6500;
      var wet = ctx.createGain(); wet.gain.value = 0.5;
      src.connect(dry); dry.connect(S.out); src.connect(cv); cv.connect(tone); tone.connect(wet); wet.connect(S.out);
      src.start(Math.max(t, ctx.currentTime));
    }
    if (riseBuf) { play(riseBuf); return; }
    if (!RISE_RAW) { return; }
    RISE_RAW.then(function (ab) { if (!ab) { return; } ctx.decodeAudioData(ab.slice(0), function (b) { riseBuf = b; play(b); }, function () {}); });
  }
  function darkRaise(S, t) {
    var ctx = S.ctx;
    [55, 82.4, 77.8].forEach(function (f, i) {
      var o = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * 1.02, t + 1.6);
      lp.type = "lowpass"; lp.frequency.setValueAtTime(200, t); lp.frequency.exponentialRampToValueAtTime(900, t + 1.0); lp.frequency.exponentialRampToValueAtTime(250, t + 2.0);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(i ? 0.05 : 0.08, t + 0.9); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);
      o.connect(lp); lp.connect(g); send(S, g, 0.8, 0.5, 0.4); o.start(t); o.stop(t + 2.2);
    });
    /* the dissolve: a dry, crackling hiss drifting up */
    hiss(S, t + 0.15, 0.9, "bandpass", 1200, 5200, 2.2, 0.14, 0.4);
    [622.3, 739.99, 932.33].forEach(function (f, i) { tone(S, t + 0.2 + i * 0.12, "sine", f, f * 0.98, 1.0, 0.035, 0.6, 0.6); });
    /* breaking out of the ground */
    var rt = t + 1.0;
    tone(S, rt, "sine", 70, 32, 1.1, 0.5, 1, 0.3, 0.5);
    var n = noiseSrc(S, rt, 0.9), lp2 = ctx.createBiquadFilter(); lp2.type = "lowpass"; lp2.frequency.value = 300;
    var ng = env(S, rt, 0.35, 0.04, 0.8); n.connect(lp2); lp2.connect(ng); send(S, ng, 0.8, 0.3, 0.4);
    contact(S, rt + 0.45, 0.6, 0.6, 0.2);
    chimeNote(S, rt + 0.6, 1244.5, 0.5); chimeNote(S, rt + 0.68, 1661.2, 0.35);
  }
  /* Recall, part 1 (with the beam): a shimmering hum that rises as both are pulled up. */
  function recallBeamUp(S, t) {
    hiss(S, t + 0.3, 1.0, "bandpass", 500, 5000, 1.4, 0.16, 0.5);
    [440, 554.37, 659.25].forEach(function (f, i) {
      var o = S.ctx.createOscillator(), g = S.ctx.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2, t + 1.25);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.045, t + 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
      o.connect(g); send(S, g, 0.7, 0.5); o.start(t); o.stop(t + 1.35);
    });
  }
  /* Recall, part 2 (the callout, as she lands): a short whoosh down and a bright sparkle. */
  function recallWarp(S, t) {
    hiss(S, t, 0.22, "bandpass", 5000, 900, 1.2, 0.16, 0.4);
    [3136, 2637, 2093, 1568].forEach(function (f, i) { chimeNote(S, t + 0.12 + i * 0.045, f, 0.5 - i * 0.07); });
  }
  /* Foresight: a generic time warp. A reversed swell with a falling, wobbling
     tone that snaps off into a soft shimmer. */
  function timeWarp(S, t) {
    var ctx = S.ctx, dur = 1.1;
    var src = noiseSrc(S, t, dur), f = ctx.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 1;
    f.frequency.setValueAtTime(600, t); f.frequency.exponentialRampToValueAtTime(4500, t + dur);
    var g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + dur);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.06);
    src.connect(f); f.connect(g); send(S, g, 0.8, 0.5);
    var o = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), og = ctx.createGain();
    o.type = "triangle"; o.frequency.setValueAtTime(880, t); o.frequency.exponentialRampToValueAtTime(220, t + dur);
    lfo.frequency.setValueAtTime(5, t); lfo.frequency.linearRampToValueAtTime(14, t + dur); lg.gain.value = 18;
    lfo.connect(lg); lg.connect(o.frequency);
    og.gain.setValueAtTime(0.0001, t); og.gain.linearRampToValueAtTime(0.09, t + 0.25); og.gain.setValueAtTime(0.09, t + dur - 0.05);
    og.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.04);
    o.connect(og); send(S, og, 0.8, 0.5); o.start(t); lfo.start(t); o.stop(t + dur + 0.1); lfo.stop(t + dur + 0.1);
    chimeNote(S, t + dur, 1760, 0.5); chimeNote(S, t + dur + 0.06, 2349.3, 0.35);
  }
  function ascendHit(S, t) {
    hiss(S, t, 0.45, "highpass", 1500, 9000, 0.6, 0.12, 0.5, 0.6);
    var h = t + 0.42;
    [293.66, 440, 587.33, 739.99, 880, 1174.66].forEach(function (f, i) {
      var o = S.ctx.createOscillator(), g = S.ctx.createGain();
      o.type = i < 2 ? "triangle" : "sine"; o.frequency.value = f; o.detune.value = (i % 2 ? 4 : -4);
      g.gain.setValueAtTime(0.0001, h); g.gain.exponentialRampToValueAtTime(i < 2 ? 0.09 : 0.06, h + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, h + 2.4);
      o.connect(g); send(S, g, 1, 0.5, 0.7); o.start(h); o.stop(h + 2.5);
    });
    [2349.3, 3523.9].forEach(function (f, i) { tone(S, h, "sine", f, f, 1.6, i ? 0.03 : 0.06, 1, 0.4, 0.6); });
    tone(S, h, "sine", 146.83, 146.83, 1.4, 0.18, 1, 0.3, 0.4);
  }
  function angelic(S, t) {
    var D5 = 587.3, notes = [
      [0.00, 587.3], [0.16, 740.0], [0.32, 880.0], [0.48, 830.6],
      [0.64, 880.0], [0.80, 1108.7], [0.98, 987.8], [1.16, 1174.7]];
    notes.forEach(function (n) { harpNote(S, t + n[0], n[1], 1.9, 1.4); });
    [587.3, 740.0, 880.0, 1174.7, 1480].forEach(function (f, i) { harpNote(S, t + 1.42 + i * 0.035, f, 1.4, 2.6); });
    [293.7, 440, 587.3].forEach(function (f) {
      var o = S.ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
      var g = S.ctx.createGain(); g.gain.setValueAtTime(0.0001, t + 1.2);
      g.gain.linearRampToValueAtTime(0.035, t + 1.6); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.6);
      o.connect(g); send(S, g, 0.5, 0.4, 1); o.start(t + 1.2); o.stop(t + 3.7);
    });
  }
  function cornerDread(S, t) {
    /* Heartbeat, bell and a quick climb, about 0.4 s, then the reverb. */
    [0, 0.12].forEach(function (d, i) { tone(S, t + d, "sine", i ? 64 : 74, 40, 0.12, 0.95, 1, 0.3, 0.4); });
    metal(S, t + 0.005, 98, 0.85, 0.35);
    var tr = S.ctx.createOscillator(), tg = S.ctx.createGain(); tr.frequency.value = 16; tg.gain.value = 0.5;
    var bus = S.ctx.createGain(); bus.gain.setValueAtTime(0.0001, t + 0.03);
    bus.gain.linearRampToValueAtTime(0.11, t + 0.2); bus.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    tr.connect(tg); tg.connect(bus.gain);
    var bp = S.ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1400; bp.Q.value = 0.7;
    bp.connect(bus); send(S, bus, 0.9, 0.5, 0.8);
    [220, 233.1, 311.1].forEach(function (f) {
      var o = S.ctx.createOscillator(); o.type = "sawtooth";
      o.frequency.setValueAtTime(f, t + 0.03); o.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.4);
      o.connect(bp); o.start(t + 0.03); o.stop(t + 0.45);
    });
    tr.start(t + 0.03); tr.stop(t + 0.45);
  }

  /* "Cast the Empress into the Spyre!": war drums, then a great dark horn
     chord swells, with a ghostly choir and a cymbal wash on top. */
  function hornVoice(S, t, freq, dur, vol, type, detune) {
    var ctx = S.ctx, o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq * 0.985, t); o.frequency.exponentialRampToValueAtTime(freq, t + 0.18);
    o.detune.value = detune || 0;
    f.type = "lowpass"; f.Q.value = 2; f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(1900, t + 0.55);
    f.frequency.exponentialRampToValueAtTime(900, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.22);
    g.gain.setValueAtTime(vol, t + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); send(S, g, 1, 0.55, 0.35); o.start(t); o.stop(t + dur + 0.05);
  }
  /* The collapse callout: no chord, just a huge stone smash (the soundtrack carries the mood). */
  function smashHit(S, t) {
    hiss(S, t, 0.09, "highpass", 2200, 1200, 0.6, 0.9, 0.3, 0.3);          /* the crack */
    hiss(S, t + 0.01, 0.35, "bandpass", 1800, 300, 0.9, 0.55, 0.4, 0.4);  /* shattering */
    tone(S, t, "sine", 90, 32, 0.9, 0.95, 1, 0.3, 0.6);                    /* the boom */
    hiss(S, t, 0.6, "lowpass", 400, 80, 0.7, 0.6, 0.3, 0.5);
    for (var i = 0; i < 12; i++) {                                         /* debris */
      contact(S, t + 0.08 + Math.random() * 0.9, 0.5 + Math.random() * 0.9, 0.2 + Math.random() * 0.35, 0.6);
    }
  }
  function warHorn(S, t) {
    /* drums: dum . dum-DUM */
    [[0, 0.7], [0.32, 0.55], [0.5, 1]].forEach(function (d) {
      tone(S, t + d[0], "sine", 95, 42, 0.9, 0.65 * d[1], 1, 0.35, 0.4);
      hiss(S, t + d[0], 0.25, "lowpass", 500, 90, 0.7, 0.5 * d[1], 0.3, 0.2);
    });
    /* pickup note, then the chord: D minor, low and wide */
    var h = t + 0.5;
    hornVoice(S, h - 0.28, 110, 0.4, 0.09, "sawtooth", -6);
    [73.42, 110, 146.83, 174.61, 220].forEach(function (fq, i) {
      hornVoice(S, h, fq, 2.6, i < 2 ? 0.11 : 0.07, "sawtooth", -7);
      hornVoice(S, h, fq, 2.6, i < 2 ? 0.08 : 0.05, "sawtooth", 7);
    });
    /* choir shimmer */
    [587.33, 880, 698.46].forEach(function (fq, i) { hornVoice(S, h + 0.2 + i * 0.08, fq, 2.4, 0.025, "triangle", i * 4 - 4); });
    /* cymbal wash and a sub boom under the chord */
    hiss(S, h, 2.2, "highpass", 5000, 8000, 0.5, 0.18, 0.6, 0.4);
    tone(S, h, "sine", 48, 30, 2.0, 0.5, 1, 0.3, 0.6);
  }

  /* PLAY: a boulder drops in a cave. A cracking hit, a deep "pooogh"
     thud, gravel trickling, all ringing out in a long cavern echo. */
  var lastBigCount = -1, bigCountTimer = null;
  function bigCountSlam(n) {
    var el = document.getElementById("bigCount");
    el.innerHTML = "<b>" + n + "</b>"; el.hidden = false;
    boardEl.classList.remove("slamShake"); void boardEl.offsetWidth;
    setTimeout(function () { boardEl.classList.add("slamShake"); }, 150);
    setTimeout(caveRock, 120);
    clearTimeout(bigCountTimer);
    bigCountTimer = setTimeout(function () { el.hidden = true; el.innerHTML = ""; }, 1200);
  }
  function caveRock() {
    if (!soundOn) { return; }
    var S = sfxCtx(); if (!S) { return; }
    var t = S.ctx.currentTime + 0.02;
    hiss(S, t, 0.07, "bandpass", 2600, 900, 1.2, 0.5, 0.5, 0.15);
    tone(S, t, "sine", 92, 36, 0.55, 0.95, 1, 0.6, 0.2);
    tone(S, t + 0.01, "triangle", 60, 30, 0.45, 0.5, 1, 0.5, 0.15);
    hiss(S, t, 0.45, "lowpass", 900, 110, 0.8, 0.7, 0.6, 0.2);
    for (var i = 0; i < 6; i++) {
      var d = 0.08 + Math.random() * 0.3;
      hiss(S, t + d, 0.025 + Math.random() * 0.03, "bandpass", 1500 + Math.random() * 2500, 800, 2, 0.07 + Math.random() * 0.08, 0.5, 0.1);
    }
  }
  /* Announcer voice lines (Bobby's recordings: pitched down a touch,
     short dark reverb), played with the callout. */
  /* Voice lines live in assets/voice/. Each is fetched once at load so it plays on time. */
  var VO_SRC = { heave: "assets/voice/broth-light-touch.mp3", shield: "assets/voice/shield-block.mp3", pin: "assets/voice/pinned.mp3", stone: "assets/voice/petrified.mp3", fear: "assets/voice/fear-me.mp3", bird: "assets/voice/birdsong.mp3", sac: "assets/voice/sacrifice.mp3", fall: "assets/voice/banished.mp3", corner: "assets/voice/cornered.mp3" };
  var voRaw = {}, voBuf = {};
  if (typeof fetch === "function") { Object.keys(VO_SRC).forEach(function (k) { voRaw[k] = fetch(VO_SRC[k]).then(function (r) { return r.arrayBuffer(); }).catch(function () { return null; }); }); }
  function voice(kind) {
    if (!soundOn || !VO_SRC[kind]) { return; }
    var S = sfxCtx(); if (!S) { return; }
    function play(buf) { var src = S.ctx.createBufferSource(), g = S.ctx.createGain(); g.gain.value = kind === "shield" ? 0.55 : kind === "heave" ? 0.8 : kind === "fear" ? 0.12 : kind === "bird" ? 0.45 : 0.38; src.buffer = buf; src.connect(g); g.connect(S.out); src.start(S.ctx.currentTime + 0.03); if (kind === "stone") { setTimeout(function () { voice("fear"); }, Math.max(0, buf.duration - 0.4) * 1000 + 30); } }
    if (voBuf[kind] === true) { return; }
    if (voBuf[kind]) { play(voBuf[kind]); return; }
    if (!voRaw[kind]) { return; }
    voRaw[kind].then(function (ab) { if (!ab) { return; } S.ctx.decodeAudioData(ab.slice(0), function (buf) { voBuf[kind] = buf; play(buf); }, function () {}); });
  }
  /* ---- Gameplay music: Bobby's guitar loops, layered as the game builds ----
     Six loops, all exactly 25.6 s, all started on the same clock so they stay
     locked together; each layer is just faded in or out.
       1      from the start
       2      joins at a random point early on (between moves 2 and 6)
       3      joins at move 10
       war    from move 20 (the collapse): layer 3 plays out its loop, then at
              the loop line 3 drops and 4 + 4b (double-tracked) + 5 come in. */
  /* Strings soundtrack: three 24 s loops. 1 from the start, 2 at move 10,
     3 at move 20 (the collapse). */
  /* Two soundtracks, picked in the menu (Soundtrack: Strings / Orchestra).
     Orchestra ("Gameplay 2"): nine parts, all exported as the same 64-bar
     cycle (46.27 s), so they play in sync from the start, silent until
     their move. Each part comes in on its move number, but only on the
     next boundary of its own clip length (16, 32 or 64 bars), so it
     always lands on its own downbeat. */
  var TRACKS = {
    /* Epic (Dec 20): parts exported as 32 s loops at 90 BPM (12 bars of 4/4,
       1 bar = 2.67 s). The phrase line is 6 bars (16 s): parts 3, 4 and 5
       repeat every 16 s, so any change on a phrase line stays in time.
       eS (Simple Guitar) is the opener; until its file arrives (the first
       export was silent), part 2 opens instead. Arranged by musicEpic(). */
    epic: { name: "Epic", loop: 1411200 / 44100, bar: 1411200 / 44100 / 12,
      files: { eS: "epic-simple", e2: "epic-2", e3: "epic-3", e4: "epic-4", e5: "epic-5", e6: "epic-6" },
      gain: { eS: 0.8, e2: 0.9, e3: 0.9, e4: 0.98, e5: 0.98, e6: 1.5 } }, /* +3.5 dB to match the other songs */
    /* Guitar (Dec 19): seven parts, each a 40.32 s loop at 125 BPM (84
       beats), exported in sync and normalized, so the gains balance them by
       loudness. bar = 4 beats; the phrase is 12 beats (the "anywhere" riffs
       repeat every 12, and 84 = 7 phrases, so phrase lines stay locked
       across the loop seam). Rhythm is the constant; lead, anywhere and
       anywhere2 are the free leads; 7, 8 and 9 (8 and 9 are a doubled pair)
       are the backing. Arranged by musicGuitar(). */
    guitar: { name: "Guitar", loop: 1778112 / 44100, bar: 1778112 / 44100 / 21,
      files: { gr: "guitar-rhythm", gl: "guitar-lead", ga: "guitar-anywhere", ga2: "guitar-anywhere2", g7: "guitar-7", g8x: "guitar-8", g9: "guitar-9" },
      gain: { gr: 0.7, gl: 0.94, ga: 0.72, ga2: 0.55, g7: 0.43, g8x: 0.68, g9: 0.94 } },
    /* Orchestra (Gameplay 2, second take, Dec 19): ten parts, each a 46.27 s
       loop (64 Ableton bars at this tempo; 1 bar = 0.723 s), exported in sync
       and normalized, so the gains below follow Bobby's Ableton faders
       relative to part 1 (Random capped). enter = [move, bars to wait for]. */
    orchestra: { name: "Orchestra", loop: 2040289 / 44100, bar: 2040289 / 44100 / 64,
      files: { g1: "gameplay2-1", g5: "gameplay2-5", g8: "gameplay2-8", g12: "gameplay2-12", g15: "gameplay2-15",
        g20: "gameplay2-20", g22: "gameplay2-22", g25: "gameplay2-25", g30: "gameplay2-30", gR: "gameplay2-random" },
      gain: { g1: 0.7, g5: 1.29, g8: 0.95, g12: 0.19, g15: 0.23, g20: 1.38, g22: 0.33, g25: 0.29, g30: 0.27, gR: 1.8 },
      enter: { g1: [0, 32], g5: [5, 4], g8: [8, 16], g12: [12, 16] } }
  };
  /* Soundtrack choice (menu): "random" (default) picks Orchestra or Guitar
     at random for each new game; or lock one in. */
  /* Dec 20: Orchestra is the default and only song unless the player picks
     another in the menu (new storage key, so the old Random default resets). */
  var musicPref = "orchestra";
  try { var sp = localStorage.getItem("spyre_track2"); if (sp === "random" || TRACKS[sp]) { musicPref = sp; } } catch (e) {}
  var musicTrack = musicPref === "random" ? (Math.random() < 0.5 ? "orchestra" : "guitar") : musicPref;
  function musicPickTrack() {
    var want = musicPref === "random" ? (Math.random() < 0.5 ? "orchestra" : "guitar") : musicPref;
    if (want !== musicTrack) { musicUseTrack(want); }
  }
  var MUSIC_LOOP, MUSIC_BAR, MUSIC_FILES, MUSIC_GAIN;
  function musicUseTrack(id) {
    var T = TRACKS[id]; musicTrack = id;
    MUSIC_LOOP = T.loop; MUSIC_BAR = T.bar; MUSIC_FILES = T.files; MUSIC_GAIN = T.gain;
    if (typeof mus !== "undefined" && mus) { mus.bufs[id] = mus.bufs[id] || {}; mus.buf = mus.bufs[id]; mus.ready = !!mus.readyT[id]; mus.loading = !!mus.loadingT[id]; mus.rev = {}; }
  }
  musicUseTrack(musicTrack);
  var musicOn = true;
  try { musicOn = localStorage.getItem("spyre_music") !== "off"; } catch (e) {}
  var mus = { raw: null, buf: {}, bufs: {}, readyT: {}, loadingT: {}, picked: false, ready: false, loading: false, playing: false, t0: 0, src: {}, g: {}, master: null,
    l2At: 6, war: false, warAt: null, lastPly: 0 };
  function voWarm(S) { /* decode every voice line once; returns true when all are ready */
    var ready = true;
    Object.keys(VO_SRC).forEach(function (k) {
      if (voBuf[k]) { return; }
      ready = false;
      if (voWarm.busy[k] || !voRaw[k]) { return; }
      voWarm.busy[k] = true;
      voRaw[k].then(function (ab) { if (!ab) { voBuf[k] = true; return; } S.ctx.decodeAudioData(ab.slice(0), function (buf) { voBuf[k] = buf; }, function () { voBuf[k] = true; }); });
    });
    return ready;
  }
  voWarm.busy = {};
  function musicLoad(S) {
    if (!voWarm(S)) { return; } /* voices first: a big music decode must never hold up "Sacrifice!" */
    var tr = musicTrack;
    /* Keep only the song that's playing in memory (decoded music is large). */
    Object.keys(mus.bufs).forEach(function (id) { if (id !== tr && !mus.loadingT[id]) { mus.bufs[id] = {}; mus.readyT[id] = false; } });
    mus.bufs[tr] = mus.bufs[tr] || {}; mus.buf = mus.bufs[tr];
    if (mus.readyT[tr] || mus.loadingT[tr]) { return; }
    mus.loadingT[tr] = true;
    var files = TRACKS[tr].files, keys = Object.keys(files), left = keys.length, store = mus.bufs[tr];
    keys.forEach(function (k) {
      fetch("assets/music/layers/" + files[k] + ".mp3").then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
        S.ctx.decodeAudioData(ab, function (b) { store[k] = b; if (--left === 0) { mus.readyT[tr] = true; mus.loadingT[tr] = false; } },
          function () { mus.loadingT[tr] = false; });
      }).catch(function () { mus.loadingT[tr] = false; });
    });
  }
  /* mp3 adds a little silence at the front unless the decoder trims it. */
  function musicOffset(b) { return b.duration > MUSIC_LOOP + 0.02 ? 1105 / 44100 : 0; }
  function musicStart(S) {
    var ctx = S.ctx;
    mus.master = ctx.createGain(); mus.master.gain.value = 0.0001;
    /* glue: a gentle compressor so stacked parts never clip */
    var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -12; comp.knee.value = 8; comp.ratio.value = 3; comp.attack.value = 0.02; comp.release.value = 0.3;
    /* effects: a low-pass filter for sweeps (wide open = no effect) and a
       delay send for echo throws (silent until musicThrow). */
    /* (Dec 20) Reverb only: the filter and delay nodes are gone, they cost CPU for nothing. */
    mus.lp = null; mus.dSend = null;
    mus.master.connect(comp); comp.connect(S.out);
    /* big-moment reverb: a send that is silent until musicVerb() swells it */
    mus.wet = ctx.createGain(); mus.wet.gain.value = 0;
    if (!mus.ir || mus.ir.sampleRate !== ctx.sampleRate) {
      var len = Math.floor(ctx.sampleRate * 3.6), ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (var ch = 0; ch < 2; ch++) { var d = ir.getChannelData(ch); for (var i = 0; i < len; i++) { d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); } }
      mus.ir = ir;
    }
    /* The convolver is the heaviest node: it is only wired in while a
       reverb swell is actually sounding (musicVerb), then unplugged. */
    var cv = ctx.createConvolver(); cv.buffer = mus.ir; mus.wet.connect(cv); cv.connect(comp); mus.cv = cv; mus.wetOn = false;
    mus.t0 = ctx.currentTime + 0.15;
    Object.keys(MUSIC_FILES).forEach(function (k) {
      var b = mus.buf[k], off = musicOffset(b);
      var src = ctx.createBufferSource(); src.buffer = b; src.loop = true;
      src.loopStart = off; src.loopEnd = off + MUSIC_LOOP;
      /* Layer 1 is at full level from the very first beat, so the first chord isn't faded away. */
      var first = k === "g1" || k === "gr" || k === "eS" || (k === "e2" && !MUSIC_FILES.eS);
      var g = ctx.createGain(); g.gain.value = first ? MUSIC_GAIN[k] : 0; if (first) { g._want = MUSIC_GAIN[k]; }
      src.connect(g); g.connect(mus.master); src.start(mus.t0, off);
      mus.src[k] = src; mus.g[k] = g;
    });
    mus.master.gain.setValueAtTime(0.0001, mus.t0 - 0.02);
    mus.master.gain.linearRampToValueAtTime(0.32, mus.t0 + 0.01); /* no long fade-in: it starts right on the first chord */
    mus.playing = true; mus.war = false; mus.warAt = null; mus.dr = null; mus.sc = null; mus.rnd = null; mus.gs = null; mus.es = null;
    mus.l2At = 4 + Math.floor(Math.random() * 9); /* 2 to 6 full moves in */
  }
  function musicStop(S, fade) {
    if (!mus.playing) { return; }
    var t = S.ctx.currentTime, m = mus.master, srcs = mus.src;
    m.gain.cancelScheduledValues(t); m.gain.setValueAtTime(Math.max(0.0001, m.gain.value), t);
    m.gain.exponentialRampToValueAtTime(0.0001, t + fade);
    Object.keys(srcs).forEach(function (k) { try { srcs[k].stop(t + fade + 0.1); } catch (e) {} });
    mus.playing = false; mus.src = {}; mus.g = {};
  }
  function musicNext(S, step) { /* next bar or loop line on the music clock */
    var t = S.ctx.currentTime + 0.05, n = Math.ceil((t - mus.t0) / step);
    return mus.t0 + Math.max(0, n) * step;
  }
  function musicSet(k, on, at, ramp) {
    var g = mus.g[k]; if (!g) { return; }
    var want = on ? MUSIC_GAIN[k] : 0;
    if (g._want === want) { return; }
    g._want = want;
    g.gain.cancelScheduledValues(at); g.gain.setValueAtTime(g.gain.value, at);
    g.gain.linearRampToValueAtTime(want, at + ramp);
  }
  /* Lock the phone or switch apps: all game audio (music, sounds, the title
     song) pauses, and picks up where it left off when you come back. The
     music layers share one clock, so they stay in sync. */
  var titleWasPlaying = false;
  function audioAway(away) {
    var ts = document.getElementById("titleSong");
    if (away) {
      if (sfx && sfx.ctx.state === "running") { sfx.ctx.suspend(); }
      if (ts && !ts.paused) { titleWasPlaying = true; ts.pause(); }
    } else {
      if (sfx && sfx.ctx.state !== "running") { sfx.ctx.resume(); }
      if (ts && titleWasPlaying) { titleWasPlaying = false; ts.play().catch(function () {}); }
    }
  }
  document.addEventListener("visibilitychange", function () { audioAway(document.hidden); });
  window.addEventListener("pagehide", function () { audioAway(true); });
  window.addEventListener("pageshow", function () { if (!document.hidden) { audioAway(false); } });
  function musicTick() {
    if (document.hidden) { return; }
    var want = soundOn && musicOn && !onTitle() && !setupMode && !gameOver;
    var S = (want || mus.playing) ? sfxCtx() : null;
    if (!S) { return; }
    if (!want) { musicStop(S, gameOver ? 2.5 : 0.8); return; }
    var newGame = ply < mus.lastPly - 2 || (ply === 0 && mus.lastPly > 0);
    if (newGame && mus.playing) { musicStop(S, 0.6); }
    if (newGame) { mus.picked = false; }
    mus.lastPly = ply;
    if (!mus.playing && !mus.picked) { musicPickTrack(); mus.picked = true; } /* a fresh pick for each new game */
    if (!mus.readyT[musicTrack]) { musicLoad(S); return; }
    mus.buf = mus.bufs[musicTrack];
    if (!mus.playing) { musicStart(S); }
    var bar = musicNext(S, MUSIC_BAR);
    var moveNo = Math.floor(ply / 2);
    if (musicTrack === "orchestra") {
      /* Up to move 15 the parts build by move: 1 the whole time, then 5, 8
         and 12, each on its next phrase line. From move 15 the music runs on
         its own clock (musicEvolve) and keeps changing, move or no move. */
      var EN = TRACKS.orchestra.enter;
      var lv = musicDrama(moveNo);
      if (!puzzleMode && moveNo >= 15) { musicEvolve(S, lv, moveNo); return; }
      mus.sc = null;
      Object.keys(MUSIC_FILES).forEach(function (k) {
        var on = k === "g1" || (!puzzleMode && !!EN[k] && moveNo >= EN[k][0]);
        var at = musicNext(S, (EN[k] ? EN[k][1] : 16) * MUSIC_BAR);
        /* Part 5 comes in at full volume a hair before the line: its strums start
           ~35 ms early, so a ramp there swallowed the first chord. */
        musicSet(k, on, Math.max(S.ctx.currentTime, at - (on && k === "g5" ? 0.08 : 0.04)), on ? (k === "g5" ? 0.005 : 2 * MUSIC_BAR) : 2);
      });
      return;
    }
    if (musicTrack === "epic") { musicEpic(S, moveNo, musicDrama(moveNo)); return; }
    musicGuitar(S, moveNo, musicDrama(moveNo));
  }
  /* Orchestra drama: from move 15 on, the last five parts (18, 20-1, 20-2,
     27, 30) come in by how tense the game is, not by a fixed move. A slow
     build by move number, plus a boost when momentum swings (a big jump in
     the score, about a piece lost, or the lead changing hands), an Empress is cornered, or the
     tower is collapsing. The level rises at once and falls back one part
     per full move, so it breathes. Each part still waits for its own loop
     line, so they always line up. Returns how many late parts to play. */
  function musicDrama(moveNo) {
    var D = mus.dr;
    if (!D || ply < D.ply) { D = mus.dr = { ply: -1, ev: [], hot: 0, heat: 0, shown: 0, at: 0 }; }
    if (puzzleMode || moveNo < 15) { D.shown = 0; D.ply = ply; return 0; }
    if (ply !== D.ply) {
      D.ply = ply;
      var v = 0; try { v = simEvalFor(board, "w"); } catch (e) {}
      D.ev.push(v);
      var prev = D.ev.length > 2 ? D.ev[D.ev.length - 3] : v;
      var swing = Math.abs(v - prev), flip = (v > 100 && prev < -100) || (v < -100 && prev > 100);
      if (flip || swing > 250) { D.hot = ply + 6; D.heat = 2; try { musicVerb(0.35); } catch (e) {} }
      else if (swing > 120 && D.heat < 2) { D.hot = ply + 4; D.heat = 1; }
      if (ply >= D.hot) { D.heat = 0; }
      var base = moveNo >= 33 ? 4 : moveNo >= 27 ? 3 : moveNo >= 23 ? 2 : moveNo >= 19 ? 1 : 0;
      var bonus = D.heat;
      if (isCornered(board, "w") || isCornered(board, "b")) { bonus += 1; }
      if (RING > 0 || PYRE_LIT) { bonus += 1; }
      var want = Math.min(5, base + bonus);
      if (want > D.shown) { D.shown = want; D.at = ply; }
      else if (want < D.shown && ply - D.at >= 2) { D.shown -= 1; D.at = ply; }
    }
    return D.shown;
  }
  /* Orchestra from move 15: the arrangement evolves on the music's own
     clock. Every 16 bars (sometimes it holds for 32) it picks a new scene:
     part 1 always, plus a set of others, from stripped back (1 + one part)
     to everything. It leans fuller when the game is tense (drama level)
     and sparer when it's calm, with some randomness, never the same scene
     twice in a row. Moves 15-19 use parts up to 15 (the first scene brings
     15 in); from move 20 everything is open (the first scene brings 20 in).
     Changes land on the 16-bar line; entering parts hit the downbeat or
     swell in over 4 bars; leaving parts fade over 1 or 4 bars. Random gets
     an occasional single 32-bar pass (its two harp moments) from move 20. */
  var SCENES_A = [
    { i: 1, p: ["g5"] }, { i: 1, p: ["g8"] }, { i: 1, p: ["g12"] },
    { i: 2, p: ["g5", "g8", "g15"] }, { i: 2, p: ["g8", "g12", "g15"] }, { i: 2, p: ["g5", "g15"] },
    { i: 3, p: ["g5", "g8", "g12", "g15"] }
  ];
  var SCENES_B = [
    { i: 1, p: ["g5"] }, { i: 1, p: ["g12"] }, { i: 1, p: ["g22"] }, { i: 1, p: ["g25"] }, { i: 1, p: ["g8"] },
    { i: 2, p: ["g5", "g8", "g20"] }, { i: 2, p: ["g12", "g15", "g22"] }, { i: 2, p: ["g8", "g25", "g30"] }, { i: 2, p: ["g5", "g20", "g22"] },
    { i: 3, p: ["g5", "g8", "g12", "g20", "g25"] }, { i: 3, p: ["g8", "g15", "g20", "g22", "g30"] }, { i: 3, p: ["g5", "g12", "g15", "g25", "g30"] },
    { i: 4, p: ["g5", "g8", "g12", "g15", "g20", "g22", "g25", "g30"] }
  ];
  function musicEvolve(S, lv, moveNo) {
    var len = 16 * MUSIC_BAR, at = musicNext(S, len), idx = Math.round((at - mus.t0) / len);
    var bar = MUSIC_BAR, now = S.ctx.currentTime, late = moveNo >= 20;
    /* Random: from move 20, now and then one full 32-bar pass, starting on its own 32-bar line */
    if (late && idx % 2 === 0 && (!mus.rnd || mus.rnd.idx !== idx)) {
      var R = mus.rnd || { last: -99 };
      var go = idx - R.last >= 6 && Math.random() < 0.35;
      mus.rnd = { idx: idx, last: go ? idx : R.last };
      if (go) { musicSet("gR", true, Math.max(now, at - 0.04), 0.05); }
      else if (mus.g.gR && mus.g.gR._want > 0) { musicSet("gR", false, Math.max(now, at - 0.04), 2 * bar); }
    }
    var stage = late ? "B" : "A";
    if (mus.sc && mus.sc.stage === stage && idx < mus.sc.until) { return; }
    var first = !mus.sc || mus.sc.stage !== stage, lastSc = mus.sc ? mus.sc.sc : null;
    var L = late ? SCENES_B : SCENES_A, maxI = late ? 4 : 3;
    var jig = Math.random() < 0.35 ? (Math.random() < 0.5 ? -1 : 1) : 0;
    /* 15-19: it has just built up to four parts, so it hovers in the middle; from 20 the drama drives it */
    var target = Math.max(1, Math.min(maxI, (late ? 1 + Math.round(lv * (maxI - 1) / 5) : 2) + jig));
    if (late && !first && Math.random() < 0.15) { target = 1; } /* now and then it breathes: 1 and one other part */
    var need = first ? (late ? "g20" : "g15") : null;
    var pool = L.filter(function (x) { return x !== lastSc && (!need || x.p.indexOf(need) >= 0) && Math.abs(x.i - target) <= 1; });
    if (!pool.length) { pool = L.filter(function (x) { return x !== lastSc && (!need || x.p.indexOf(need) >= 0); }); }
    var best = pool.filter(function (x) { return x.i === target; });
    var pick = best.length && Math.random() < 0.7 ? best : pool;
    var sc = pick[Math.floor(Math.random() * pick.length)];
    mus.sc = { stage: stage, sc: sc, until: idx + (Math.random() < 0.35 ? 2 : 1) };
    Object.keys(MUSIC_FILES).forEach(function (k) {
      if (k === "gR") { return; }
      var on = k === "g1" || sc.p.indexOf(k) >= 0, g = mus.g[k];
      if (!g || (g._want > 0) === on) { return; }
      if (on) {
        var swell = Math.random() < 0.5 && at - 4 * bar > now + 0.1;
        musicSet(k, true, swell ? at - 4 * bar : Math.max(now, at - 0.08), swell ? 4 * bar : 0.005); /* hard entries: fully on before the strum */
      } else {
        musicSet(k, false, Math.max(now, at - 0.04), Math.random() < 0.5 ? 4 * bar : bar);
      }
    });
  }
  /* Big moments (a piece banished, a sacrifice, Recall, Raise, the Spyre,
     the collapse, a big swing in the game): the music blooms into a long
     reverb for a few bars, then dries back out. */
  function musicVerb(amount, when) {
    if (!mus.playing || !mus.wet || !sfx) { return; }
    if (!mus.wetOn) { try { mus.master.connect(mus.wet); mus.wetOn = true; } catch (e) {} }
    clearTimeout(mus.wetOff);
    var wetMaster = mus.master, wetNode = mus.wet;
    mus.wetOff = setTimeout(function () { if (mus.wet === wetNode) { try { wetMaster.disconnect(wetNode); } catch (e) {} mus.wetOn = false; } },
      Math.max(0, ((when || 0) - sfx.ctx.currentTime)) * 1000 + 8 * MUSIC_BAR * 1000 + 4000);
    var t = Math.max(sfx.ctx.currentTime, when || 0), w = mus.wet.gain, cur = Math.max(w.value, 0);
    var peak = Math.max(cur, amount);
    w.cancelScheduledValues(t); w.setValueAtTime(cur, t);
    w.linearRampToValueAtTime(peak, t + 0.25);
    w.setValueAtTime(peak, t + 2 * MUSIC_BAR);
    w.linearRampToValueAtTime(0, t + 8 * MUSIC_BAR);
  }
  /* Guitar arrangement: more restless than the Orchestra.
     - Rhythm plays the whole time.
     - The leads (lead, anywhere, anywhere2) come and go on their own, alone
       or together, from move 3: each phrase line every lead may come in, stay
       or drop out (a lead stays at least 2 phrases), more of them the tenser
       the game. Never more than two at once unless things are serious.
     - Backing builds by move: 8 at move 5, its double 9 at move 8, 7 at move 11.
     - From move 12 the backing moves on the music's own clock: every 1 to 3
       phrases a new backing set (none / one / two / all three), from the
       drama level plus randomness.
     - When things get serious (drama 4+, an Empress cornered, the collapse)
       it blends everything: all seven parts together, held 2 to 4 phrases,
       blooming into reverb as it lands.
     - Now and then a drop: one phrase of rhythm alone, then everything slams
       back on the next line with a reverb bloom.
     - Every change lands on a phrase line (12 beats). Parts either hit the
       downbeat, swell in over a phrase, or fade out over a bar or a phrase. */
  /* Filter sweep: glide the music's low-pass to freq over dur seconds,
     starting at when. 20000 = fully open. */
  function musicSweep(freq, when, dur) {
    return; /* Dec 20: Bobby wants reverb only, so no filter sweeps */
    if (!mus.playing || !mus.lp || !sfx) { return; }
    var f = mus.lp.frequency, t = Math.max(sfx.ctx.currentTime, when || 0);
    f.cancelScheduledValues(t); f.setValueAtTime(Math.max(40, f.value), t);
    f.exponentialRampToValueAtTime(Math.max(40, freq), t + Math.max(0.02, dur));
  }
  /* Echo throw: open the delay send for a moment (the echoes ring on). */
  function musicThrow(amount, when) {
    return; /* Dec 20: reverb only, no delay */
    if (!mus.playing || !mus.dSend || !sfx) { return; }
    var g = mus.dSend.gain, t = Math.max(sfx.ctx.currentTime, when || 0);
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(amount, t + 0.05); g.setValueAtTime(amount, t + MUSIC_BAR * 0.75);
    g.linearRampToValueAtTime(0, t + MUSIC_BAR);
  }
  /* Epic arrangement. Decided once per phrase line (6 bars, 16 s).
     - Simple Guitar plays its 32 s loop once, alone. Then it stops
       (filtered down and echoed out) and part 2 comes in.
     - Part 3 joins on the next loop line, so 2 and 3 start their loops
       together. Part 4 swells in around moves 11-14.
     - Around move 20 (sooner if the game gets tense) 5 and 6 drop in
       together, with the filter snapping open and a reverb bloom.
     - From then on it keeps changing: a new set of parts every 1-2
       phrases, fuller when the game is tense; now and then a filtered-down
       "drop" that slams back in full, a breath down to the Simple Guitar or
       part 2 alone with an echo throw, and full blasts when it's serious. */
  function musicEpic(S, moveNo, lv) {
    var ph = 6 * MUSIC_BAR, at = musicNext(S, ph), idx = Math.round((at - mus.t0) / ph);
    var E = mus.es || (mus.es = { idx: -1, s2: 3, s4: 14 + Math.floor(Math.random() * 4), in2: -1, in3: -1, in4: -1, late: -1, drop: -99, breath: -99, hold: -1, set: null });
    if (E.idx === idx) { return; }
    E.idx = idx;
    var have = function (k) { return !!MUSIC_FILES[k]; };
    var open = have("eS") ? "eS" : "e2", now = S.ctx.currentTime, on = [], verb = 0, sweep = null, thr = 0;
    var tense = lv >= 4 || (mus.dr && mus.dr.heat >= 2);
    if (puzzleMode) { on = [open]; }
    else if (E.in2 < 0) {
      /* Simple Guitar finishes its loop, then 2 starts on the loop line: a clean hand-off, never both. */
      if ((idx >= 2 && idx % 2 === 0) || !have("eS")) /* Simple Guitar plays its loop once, then 2 takes over */ { E.in2 = idx; on = ["e2"]; }
      else { on = ["eS"]; }
    } else if (E.late < 0) {
      on = ["e2"];
      if (E.in3 < 0 && idx > E.in2 + 2 && idx % 2 === 0) { E.in3 = idx; } /* a full loop after 2, on a loop line */
      if (E.in3 >= 0) { on.push("e3"); }
      if (E.in3 >= 0 && idx > E.in3 + 1 && (moveNo >= E.s4 || lv >= 4)) { if (E.in4 < 0) { E.in4 = idx; } on.push("e4"); }
      if (E.in4 >= 0 && idx > E.in4 + 2 && (moveNo >= 22 || (moveNo >= 19 && tense))) {
        E.late = idx; on = ["e2", "e3", "e4", "e5", "e6"]; verb = 0.55; sweep = "snap";
      }
    } else {
      var r = Math.random();
      if (E.sHold === idx) { on = ["eS"]; } /* Simple Guitar plays its whole loop */
      else if (E.drop === idx - 1) { on = ["e2", "e3", "e4", "e5", "e6"]; verb = 0.6; sweep = "snap"; E.hold = idx + 1; }
      else if (E.breath === idx - 1) { on = E.set ? E.set.slice() : ["e2", "e3"]; if (on.length < 2) { on = ["e2", "e3"]; } sweep = "open"; }
      else if (tense && E.hold < idx) { on = ["e2", "e3", "e4", "e5", "e6"]; verb = 0.45; E.hold = idx + 1 + Math.floor(Math.random() * 2); }
      else if (E.hold >= idx && E.set) { on = E.set.slice(); }
      else if (r < 0.13 && E.drop < idx - 4) { E.drop = idx; on = ["e2", "e4"]; sweep = "down"; }
      else if (r < 0.25 && E.breath < idx - 4) {
        var useS = have("eS") && idx % 2 === 0 && Math.random() < 0.5;
        on = [useS ? "eS" : "e2"]; E.breath = useS ? idx + 1 : idx; if (useS) { E.sHold = idx + 1; }
      }
      else {
        /* Slow changes: one part in or out at a time, toward how full the
           game wants it, then hold for 2-3 phrases. */
        var want = Math.max(2, Math.min(5, 2 + Math.round(lv / 2) + (Math.random() < 0.4 ? (Math.random() < 0.5 ? -1 : 1) : 0)));
        on = (E.set || ["e2", "e3", "e4", "e5", "e6"]).slice();
        var ALLP = ["e2", "e3", "e4", "e5", "e6"].sort(function () { return Math.random() - 0.5; });
        if (on.length < want) { var add = ALLP.filter(function (k) { return on.indexOf(k) < 0; })[0]; if (add) { on.push(add); } }
        else if (on.length > want || Math.random() < 0.5) {
          var out = on.filter(function (k) { return k !== "e2" || on.indexOf("e3") >= 0; }).sort(function () { return Math.random() - 0.5; })[0];
          on.splice(on.indexOf(out), 1);
          var add2 = on.length < want ? ALLP.filter(function (k) { return on.indexOf(k) < 0 && k !== out; })[0] : null; if (add2) { on.push(add2); }
          if (Math.random() < 0.35) { thr = 0.3; }
        }
        if (on.indexOf("e2") < 0 && on.indexOf("e3") < 0) { on.push(Math.random() < 0.5 ? "e2" : "e3"); }
        E.hold = idx + 1 + Math.floor(Math.random() * 2);
      }
      E.set = on.slice();
    }
    /* Simple Guitar and part 2 never overlap: whichever is playing ends on
       the line and the other starts there, a straight cut with no fade. */
    if (on.indexOf("eS") >= 0) { on = on.filter(function (k) { return k !== "e2"; }); }
    Object.keys(MUSIC_FILES).forEach(function (k) {
      var g = mus.g[k], want = on.indexOf(k) >= 0;
      if (!g || (g._want > 0) === want) { return; }
      if (k === "eS" || k === "e2") { musicSet(k, want, Math.max(now, at - 0.005), 0.01); return; }
      if (want) {
        var swell = sweep !== "snap" && Math.random() < 0.7;
        musicSet(k, true, swell ? Math.max(now, at - 0.04) : Math.max(now, at - 0.04), swell ? ph * (Math.random() < 0.5 ? 0.5 : 1) : 0.05);
      } else {
        musicSet(k, false, Math.max(now, at - 0.04), sweep === "snap" ? 0.08 : Math.random() < 0.6 ? ph : ph / 2);
      }
    });
    if (sweep === "down") { musicSweep(20000, at, 0.05); musicSweep(650, at + 0.1, ph - 0.3); }
    else if (sweep === "snap") { musicSweep(20000, Math.max(now, at - 0.02), 0.06); }
    else if (sweep === "open") { musicSweep(20000, at, MUSIC_BAR); }
    if (thr) { musicThrow(thr, Math.max(now, at - MUSIC_BAR)); }
    /* ...and now and then a wash of reverb on the phrase line. */
    if (!verb && !puzzleMode && moveNo >= 6 && Math.random() < 0.2) { verb = 0.2 + Math.random() * 0.2; }
    if (verb) { musicVerb(verb, at); }
  }
  function musicGuitar(S, moveNo, lv) {
    var ph = MUSIC_BAR * 3, at = musicNext(S, ph), idx = Math.round((at - mus.t0) / ph), now = S.ctx.currentTime;
    if (puzzleMode) { ["gl", "ga", "ga2", "g7", "g8x", "g9"].forEach(function (k) { musicSet(k, false, now, 1); }); return; }
    var G = mus.gs || (mus.gs = { idx: -1, lead: { gl: 0, ga: 0, ga2: 0 }, back: [], until: -1, blend: -99, drop: -99 });
    if (G.idx === idx) { return; }
    G.idx = idx;
    /* serious: a big momentum swing, an Empress cornered, the collapse, or the
       late-game peak. The full blend is a moment: 2-4 phrases, then it cools
       off for at least 5 phrases before it can blend again. */
    var heat = mus.dr ? mus.dr.heat : 0;
    var serious = lv >= 4 || heat >= 2 || isCornered(board, "w") || isCornered(board, "b") || RING > 0 || PYRE_LIT;
    var on = {}, verb = 0;
    /* backing */
    var back;
    if (moveNo < 12) {
      back = [];
      if (moveNo >= 5) { back.push("g8x"); }
      if (moveNo >= 8) { back.push("g9"); }
      if (moveNo >= 11) { back.push("g7"); }
      G.back = back;
    } else if (G.drop === idx - 1) {
      back = ["g7", "g8x", "g9"]; G.back = back; G.until = idx + 2; verb = 0.5; /* slam back after a drop */
    } else if (serious && G.blend < idx && idx - G.blend >= 6 && Math.random() < 0.6) {
      G.blend = idx + 1 + Math.floor(Math.random() * 3); verb = 0.55; back = ["g7", "g8x", "g9"]; G.back = back; G.until = G.blend + 1;
    } else if (G.blend >= idx) {
      back = ["g7", "g8x", "g9"];
    } else if (moveNo >= 14 && Math.random() < 0.1 && G.drop < idx - 6) {
      G.drop = idx; back = []; /* the drop: rhythm alone for a phrase */
    } else if (idx >= G.until) {
      var base = moveNo < 19 ? 1.5 : lv * 3 / 5 + (serious ? 0.5 : 0);
      var t = Math.max(0, Math.min(3, Math.round(base) + (Math.random() < 0.45 ? (Math.random() < 0.5 ? -1 : 1) : 0)));
      if (moveNo >= 19 && Math.random() < 0.18) { t = Math.random() < 0.5 ? 0 : 1; } /* breathe: strip the backing right back */
      var SETS = [[[]], [["g7"], ["g8x"], ["g9"], ["g8x", "g9"]], [["g7", "g8x"], ["g7", "g9"], ["g8x", "g9"]], [["g7", "g8x", "g9"]]];
      var opts = SETS[t].filter(function (x) { return x.join() !== G.back.join(); });
      back = (opts.length ? opts : SETS[t])[Math.floor(Math.random() * (opts.length || SETS[t].length))];
      G.back = back; G.until = idx + 1 + Math.floor(Math.random() * 3);
      if (t >= 2 && Math.random() < 0.25) { verb = 0.35; }
    } else { back = G.back; }
    back.forEach(function (k) { on[k] = true; });
    /* leads */
    var blending = G.blend >= idx, dropping = G.drop === idx;
    var leads = ["gl", "ga", "ga2"], nOn = 0;
    leads.forEach(function (k) {
      var L = G.lead[k], want;
      if (moveNo < 3 || dropping) { want = false; }
      else if (blending) { want = true; }
      else if (L > 0) { want = L < 2 || Math.random() < 0.55; }
      else { want = Math.random() < 0.18 + 0.07 * lv; }
      G.lead[k] = want ? L + 1 : 0;
    });
    leads.forEach(function (k) { if (G.lead[k] > 0) { nOn++; } });
    if (!blending && !serious && nOn > 2) { var drop = leads.filter(function (k) { return G.lead[k] > 0; }).sort(function (a, b) { return G.lead[b] - G.lead[a]; })[0]; G.lead[drop] = 0; }
    leads.forEach(function (k) { if (G.lead[k] > 0) { on[k] = true; } });
    /* apply on the phrase line */
    ["gl", "ga", "ga2", "g7", "g8x", "g9"].forEach(function (k) {
      var g = mus.g[k]; if (!g) { return; }
      var want = !!on[k];
      if ((g._want > 0) === want) { return; }
      if (want) {
        var swell = !verb && Math.random() < 0.4 && at - ph > now + 0.1;
        musicSet(k, true, swell ? at - ph : Math.max(now, at - 0.04), swell ? ph : 0.05);
      } else {
        musicSet(k, false, Math.max(now, at - 0.04), dropping ? 0.08 : Math.random() < 0.5 ? ph : MUSIC_BAR);
      }
    });
    if (dropping) { musicSweep(700, at + 0.1, ph - 0.3); } else if (G.drop === idx - 1) { musicSweep(20000, Math.max(now, at - 0.02), 0.06); }
    if (verb) { musicVerb(verb, at); }
  }
  var VERB_AT = { fall: 0.45, sac: 0.55, queen: 0.75, crumble: 0.45, spyre: 0.6, recall: 0.4, raise: 0.5, tide: 0.35 };
  setInterval(musicTick, 250);
  /* ---- Board skins (cosmetic). "classic" or "frozen"; saved per device. ---- */
  var BOARD_SKINS = [["classic", "Classic"], ["frozen", "Frozen"]];
  var boardSkin = "classic";
  try { var bs0 = localStorage.getItem("spyre_skin"); if (BOARD_SKINS.some(function (x) { return x[0] === bs0; })) { boardSkin = bs0; } } catch (e) {}
  var snow = { cv: null, flakes: [], raf: 0, last: 0 };
  function snowFrame(t) {
    snow.raf = 0;
    if (boardSkin !== "frozen" || !snow.cv) { return; }
    if (!document.hidden) {
      var cv = snow.cv, w = boardEl.clientWidth, h = boardEl.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
      if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
      var dt = Math.min(50, t - (snow.last || t)) / 16.7; snow.last = t;
      var x = cv.getContext("2d"); x.clearRect(0, 0, cv.width, cv.height);
      x.fillStyle = "#fff"; x.shadowColor = "rgba(255,255,255,0.9)"; x.shadowBlur = 5 * dpr;
      snow.flakes.forEach(function (f) {
        f.y += f.s * dt; f.d += 0.02 * dt; f.x += Math.sin(f.d) * 0.0006 * dt;
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
        x.globalAlpha = 0.5 + f.r * 0.2; x.beginPath(); x.arc(f.x * cv.width, f.y * cv.height, f.r * dpr, 0, 6.283); x.fill();
      });
      x.globalAlpha = 1;
    }
    snow.raf = requestAnimationFrame(snowFrame);
  }
  function applySkin() {
    document.body.classList.toggle("skin-frozen", boardSkin === "frozen");
    var still = false; try { still = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    if (boardSkin === "frozen" && !still) {
      if (!snow.cv) {
        snow.cv = document.createElement("canvas"); snow.cv.id = "snowFx"; snow.cv.setAttribute("aria-hidden", "true");
        for (var i = 0; i < 70; i++) { snow.flakes.push({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.6, s: 0.0006 + Math.random() * 0.0011, d: Math.random() * 6.28 }); }
      }
      if (!snow.cv.parentNode) { boardEl.appendChild(snow.cv); }
      if (!snow.raf) { snow.raf = requestAnimationFrame(snowFrame); }
    } else if (snow.cv && snow.cv.parentNode) { snow.cv.parentNode.removeChild(snow.cv); }
    var sb = document.getElementById("skinBtn");
    if (sb) { sb.textContent = "Board: " + BOARD_SKINS.filter(function (x) { return x[0] === boardSkin; })[0][1]; }
  }
  (function () {
    var sb = document.getElementById("skinBtn");
    if (sb) { sb.addEventListener("click", function () {
      var i = BOARD_SKINS.map(function (x) { return x[0]; }).indexOf(boardSkin);
      boardSkin = BOARD_SKINS[(i + 1) % BOARD_SKINS.length][0];
      try { localStorage.setItem("spyre_skin", boardSkin); } catch (e) {}
      applySkin();
    }); }
    applySkin();
  })();
  /* ---- "You have no chance…" ----
     After the collapse, if a side's position scores hopeless (simEvalFor
     below -1500) on 4 of its own turns in a row, that player gets a taunt
     and the option to forfeit. Calibrated on 80 bot games: sides that hit
     this lost about 9 in 10. Once per side per game. Choosing "Fight on"
     and then winning pays "Defied the odds!" (+250). Shown only to the
     player who owns that side: vs the bot (you), pass-and-play (whoever is
     losing), and online (on your own screen only). */
  var HOPE_EVAL = -1500, HOPE_TURNS = 4;
  var hope = { w: { run: 0, shown: false, defy: false }, b: { run: 0, shown: false, defy: false } };
  function hopeReset() { hope = { w: { run: 0, shown: false, defy: false }, b: { run: 0, shown: false, defy: false } }; }
  function hopeCheck() {
    if (gameOver || setupMode || puzzleMode || watchMode) { return; }
    if (ply < 4) { hopeReset(); return; }
    if (ply < CRUMBLE_EVERY) { return; }
    var h = hope[turn];
    var v = simEvalFor(board, turn);
    h.run = v < HOPE_EVAL ? h.run + 1 : 0;
    if (h.shown || h.run < HOPE_TURNS) { return; }
    var mine = online && online.ready ? turn === online.myColor : vsComputer ? turn !== "b" : true;
    if (!mine) { return; }
    h.shown = true;
    hopeShow(turn);
  }
  function hopeShow(color) {
    var el = document.createElement("div"); el.id = "hopeless";
    el.innerHTML = '<div class="hl-in"><div class="hl-t">You have no chance\u2026</div>' +
      '<div class="hl-s">How are you going to win this one?</div>' +
      '<div class="hl-b"><button type="button" class="hl-ff">Forfeit</button><button type="button" class="hl-go">Fight on</button></div></div>';
    document.body.appendChild(el);
    el.querySelector(".hl-ff").addEventListener("click", function () {
      el.remove();
      if (gameOver) { return; }
      if (online && online.ready) { onlineSend({ t: "forfeit" }); forfeitGame(online.myColor); chatAdd("", passNames[online.myColor] + " forfeited."); }
      else { forfeitGame(color); }
    });
    el.querySelector(".hl-go").addEventListener("click", function () { el.remove(); hope[color].defy = true; });
  }
  /* ---- Foresight: the Mage gives himself up to reverse the enemy's last move ----
     Only on your turn, only right after an enemy move (never on the first
     move, so he can't vanish for nothing), and not if that move set off the
     collapse. A game-winning move is final. The reversed move can't be
     played again from that position (FORESIGHT_BAN). */
  var foresightBusy = false, foresightBtn = null;
  var FORESIGHT_ON = false; /* retired: the Mage raises the dead now */
  function foresightOk(r, c) {
    if (!FORESIGHT_ON) { return false; }
    if (online || gameOver || setupMode || puzzleMode || viewIndex !== null || foresightBusy) { return false; }
    var m = board[r] && board[r][c];
    if (!m || m.type !== "mage" || m.color !== turn || m.pinned || haunted(board, r, c, m.color)) { return false; }
    var top = undoStack[undoStack.length - 1];
    if (!top || top.turn === turn || !lastMove) { return false; } /* no enemy move to undo yet */
    if (ply < 2) { return false; } /* never on either side's first turn: he'd vanish for nothing */
    if (top.ring !== RING) { return false; }                      /* the collapse can't be undone */
    return true;
  }
  function revBuf(S, b) {
    var rb = S.ctx.createBuffer(b.numberOfChannels, b.length, b.sampleRate);
    for (var ch = 0; ch < b.numberOfChannels; ch++) { var d = rb.getChannelData(ch); d.set(b.getChannelData(ch)); d.reverse(); }
    return rb;
  }
  /* The soundtrack plays backwards (speeding up, like a tape rewinding) until the move is undone. */
  function musicRewind(S, dur) {
    if (!mus.playing || !mus.ready) { return; }
    var ctx = S.ctx, now = ctx.currentTime, pos = (((now - mus.t0) % MUSIC_LOOP) + MUSIC_LOOP) % MUSIC_LOOP;
    mus.rev = mus.rev || {};
    Object.keys(mus.g).forEach(function (k) {
      var g = mus.g[k]; if (!g._want) { return; }
      var b = mus.buf[k], off = musicOffset(b);
      if (!mus.rev[k]) { mus.rev[k] = revBuf(S, b); }
      var src = ctx.createBufferSource(); src.buffer = mus.rev[k];
      src.playbackRate.setValueAtTime(1, now); src.playbackRate.linearRampToValueAtTime(1.9, now + dur);
      var rg = ctx.createGain(); rg.gain.setValueAtTime(0.0001, now);
      rg.gain.linearRampToValueAtTime(g._want, now + 0.12); rg.gain.setValueAtTime(g._want, now + dur - 0.15);
      rg.gain.linearRampToValueAtTime(0.0001, now + dur);
      src.connect(rg); rg.connect(mus.master);
      src.start(now, Math.max(0, b.duration - off - pos)); src.stop(now + dur + 0.05);
      g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(g.gain.value, now); g.gain.linearRampToValueAtTime(0, now + 0.12);
      g.gain.setValueAtTime(0, now + dur); g.gain.linearRampToValueAtTime(g._want, now + dur + 0.6);
    });
  }
  function rewindSound(S, dur) {
    var t = S.ctx.currentTime + 0.02;
    /* reversed cymbal: a hiss that swells up to the moment time snaps back */
    var src = noiseSrc(S, t, dur), f = S.ctx.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 0.7;
    f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(6000, t + dur);
    var g = S.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.55, t + dur);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
    src.connect(f); f.connect(g); send(S, g, 0.8, 0.4, 0.5);
    /* the snap: a deep boom and a bright chime */
    tone(S, t + dur, "sine", 110, 38, 1.2, 0.9, 1, 0.3, 0.7);
    chimeNote(S, t + dur, 1318.5, 0.9); chimeNote(S, t + dur + 0.07, 1760, 0.7); chimeNote(S, t + dur + 0.14, 2637, 0.5);
  }
  function useForesight(r, c) {
    if (!foresightOk(r, c)) { return; }
    foresightBusy = true; moveSeq++;
    var mage = board[r][c], me = turn, undone = lastMove, top = undoStack[undoStack.length - 1];
    var REWIND = 1.5;
    selected = null; selectedMoves = []; pendingChoice = null;
    try { callout("foresight", "Foresight!", "The Mage turns back time."); } catch (e) {} /* a banner must never stop the rewind */
    /* he evaporates: rises, glows and scatters into motes */
    var Ssq = boardEl.clientWidth / 9, fl = boardEl.classList.contains("flipped");
    var gx = (fl ? 8 - c : c) * Ssq, gy = (fl ? 8 - r : r) * Ssq;
    var ghost = document.createElement("div"); ghost.className = "fsGhost";
    ghost.style.left = gx + "px"; ghost.style.top = gy + "px"; ghost.style.width = ghost.style.height = Ssq + "px";
    ghost.innerHTML = '<span class="piece ' + mage.color + ' mage">' + pieceSvg("mage") + "</span>";
    for (var i = 0; i < 14; i++) {
      var mo = document.createElement("i"); mo.className = "fsMote";
      mo.style.setProperty("--dx", (Math.random() * 2 - 1).toFixed(2)); mo.style.setProperty("--dy", (-0.4 - Math.random()).toFixed(2));
      mo.style.animationDelay = (Math.random() * 0.5).toFixed(2) + "s"; ghost.appendChild(mo);
    }
    boardEl.appendChild(ghost);
    board = cloneBoard(board); board[r][c] = null; render(statusEl.textContent, hintEl.textContent);
    document.body.classList.add("rewinding");
    setTimeout(function () {
      /* time snaps back to before the enemy's move, without the Mage */
      undoStack.pop();
      var before = board;
      board = cloneBoard(top.board); turn = top.turn; ply = top.ply; RING = top.ring; moveLog.length = top.log;
      lastMove = top.lastMove; seen = Object.assign({}, top.seen); lastPush = top.lastPush || null;
      SHOVE_BAN = top.shoveBan ? { board: board, fromR: top.shoveBan.fromR, fromC: top.shoveBan.fromC, tr: top.shoveBan.tr, tc: top.shoveBan.tc } : null;
      armyRestore(top.army); if (top.score) { score = { w: top.score.w, b: top.score.b }; }
      if (top.gstats) { gstats = JSON.parse(top.gstats); }
      /* remove this Mage from the restored board (where he stood before their move) */
      var gone = false;
      for (var rr = 0; rr < 9 && !gone; rr++) { for (var cc = 0; cc < 9 && !gone; cc++) {
        var q = board[rr][cc];
        if (q && q.type === "mage" && q.color === me && (q === mage || (mage.id && q.id === mage.id))) { board[rr][cc] = null; gone = true; }
      } }
      if (!gone && board[r][c] && board[r][c].type === "mage" && board[r][c].color === me) { board[r][c] = null; gone = true; }
      for (var r2 = 0; r2 < 9 && !gone; r2++) { for (var c2 = 0; c2 < 9 && !gone; c2++) {
        var q2 = board[r2][c2]; if (q2 && q2.type === "mage" && q2.color === me) { board[r2][c2] = null; gone = true; } } }
      FORESIGHT_BAN = { board: boardKey(board, turn), move: moveId(undone) };
      moveLog.push("Foresight: " + (me === "w" ? "White" : "Black") + "'s Mage undid the move");
      moveSeq++;
      render(colorName(turn) + " to move", "Time turned back. " + colorName(turn) + " must play a different move.");
    }, REWIND * 1000);
    setTimeout(function () {
      document.body.classList.remove("rewinding"); ghost.remove(); foresightBusy = false;
      scheduleBot();
    }, REWIND * 1000 + 900);
  }
  /* The bot uses its Foresight when your move just knocked off one of its pieces (not a lone Vanguard). */
  function botForesight() {
    if (!vsComputer || watchMode || puzzleMode) { return false; }
    var top = undoStack[undoStack.length - 1]; if (!top || top.turn === turn) { return false; }
    var lostBig = false;
    var count = function (b) { var n = {}; for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) { var p = b[r][c]; if (p && p.color === turn) { n[p.type] = (n[p.type] || 0) + 1; } } } return n; };
    var a = count(top.board), z = count(board);
    Object.keys(a).forEach(function (t) { if ((z[t] || 0) < a[t] && t !== "infantry") { lostBig = true; } });
    if (!lostBig) { return false; }
    for (var r = 0; r < 9; r++) { for (var c = 0; c < 9; c++) {
      if (foresightOk(r, c)) { useForesight(r, c); return true; }
    } }
    return false;
  }
  /* Raise: an arrow button above your selected Mage when one of your pieces
     has fallen. It opens a row of simple icons, one per kind of fallen piece. */
  var raiseBtn = null;
  function raiseMoves() {
    if (!selected) { return []; }
    return selectedMoves.filter(function (m) { return m.kind === "raise"; });
  }
  function renderRaiseBtn() {
    var ms = raiseMoves();
    var show = ms.length && !pendingChoice && !gameOver && viewIndex === null && !botTurnNow() && !remoteTurnNow();
    if (!show) { if (raiseBtn) { raiseBtn.hidden = true; } return; }
    if (!raiseBtn) {
      raiseBtn = document.createElement("button"); raiseBtn.type = "button"; raiseBtn.id = "raiseBtn";
      raiseBtn.setAttribute("aria-label", "Raise the dead: bring back a fallen piece");
      raiseBtn.innerHTML = ACT_ICON.raise;
      raiseBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var rm = raiseMoves(); if (!rm.length) { return; }
        pendingChoice = { r: selected.r, c: selected.c, opts: rm.map(function (m) { return { label: "raise " + NAME[m.raise], move: m }; }) };
        render(colorName(turn) + " to move", "Raise the dead: pick a piece. The Mage gives his life for it. Tap elsewhere to cancel.");
      });
      boardEl.appendChild(raiseBtn);
    }
    var Ssq = boardEl.clientWidth / 9, r = selected.r, c = selected.c;
    /* the Mage's top-right corner (as seen on screen), so it covers no neighbor */
    var fl = boardEl.classList.contains("flipped");
    raiseBtn.style.left = ((c + (fl ? 0.1 : 0.9)) * Ssq) + "px"; raiseBtn.style.top = ((r + (fl ? 0.9 : 0.1)) * Ssq) + "px";
    raiseBtn.hidden = false;
  }
  /* The eye button above a selected Mage when Foresight is available. */
  function renderForesightBtn() {
    var show = selected && foresightOk(selected.r, selected.c) && !botTurnNow() && !remoteTurnNow();
    if (!show) { if (foresightBtn) { foresightBtn.hidden = true; } return; }
    if (!foresightBtn) {
      foresightBtn = document.createElement("button"); foresightBtn.type = "button"; foresightBtn.id = "foresightBtn";
      foresightBtn.setAttribute("aria-label", "Foresight: reverse the last enemy move");
      foresightBtn.innerHTML = "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M1.5 12C4 7 7.8 4.5 12 4.5S20 7 22.5 12C20 17 16.2 19.5 12 19.5S4 17 1.5 12z'/><circle cx='12' cy='12' r='3.6' fill='currentColor'/><circle cx='13.3' cy='10.7' r='1' fill='#fff' stroke='none'/></svg>";
      foresightBtn.addEventListener("click", function (e) { e.stopPropagation(); if (selected) { useForesight(selected.r, selected.c); } });
      boardEl.appendChild(foresightBtn);
    }
    var Ssq = boardEl.clientWidth / 9, fl = boardEl.classList.contains("flipped");
    var r = fl ? 8 - selected.r : selected.r, c = fl ? 8 - selected.c : selected.c;
    foresightBtn.style.left = ((c + 0.5) * Ssq) + "px"; foresightBtn.style.top = (r * Ssq) + "px";
    foresightBtn.hidden = false;
  }
  /* ---- Spyre lightning ----
     Once the Spyre is open, jagged violet-white bolts slam down into it:
     on big moments (Banished, Into the Spyre, an Empress falling) and now
     and then on their own. Each strike is a split second, with a crack of
     thunder. */
  function spyreOpen() { var e = document.getElementById("pyreFx"); return PYRE_LIT && e && !e.hidden && !setupMode; }
  function boltPath(x0, y0, y1, jag, seg) {
    var pts = [[x0, y0]], n = seg, x = x0;
    for (var i = 1; i < n; i++) { x = x0 + (Math.random() - 0.5) * jag * 2; pts.push([x, y0 + (y1 - y0) * i / n]); }
    pts.push([x0 + (Math.random() - 0.5) * jag * 0.4, y1]);
    return pts;
  }
  function spyreStrike(big) {
    if (reduceMotion || !spyreOpen() || viewIndex !== null) { return; }
    var el = document.createElement("div");
    el.className = "spyreBolt" + (big ? " big" : "");
    var W = 100, H = 400, bolts = big ? 3 : 1, svg = "";
    for (var b = 0; b < bolts; b++) {
      var main = boltPath(50 + (Math.random() - 0.5) * 20, 0, H - 30, big ? 22 : 16, 9);
      var d = "M" + main.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L");
      svg += "<path class='glow' d='" + d + "'/><path class='core' d='" + d + "'/>";
      /* a fork or two off the main bolt */
      for (var f = 0; f < (big ? 2 : 1); f++) {
        var k = 2 + Math.floor(Math.random() * 5), st = main[k];
        var fork = boltPath(st[0], st[1], st[1] + 70 + Math.random() * 60, 18, 4).map(function (q, i) { return [q[0] + i * (Math.random() < 0.5 ? -8 : 8), q[1]]; });
        var fd = "M" + fork.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L");
        svg += "<path class='glow thin' d='" + fd + "'/><path class='core thin' d='" + fd + "'/>";
      }
    }
    el.innerHTML = "<svg viewBox='0 0 " + W + " " + H + "' preserveAspectRatio='none'>" + svg + "</svg><i class='hit'></i>";
    boardEl.appendChild(el);
    var flash = document.createElement("div"); flash.className = "spyreSky" + (big ? " big" : "");
    boardEl.appendChild(flash);
    setTimeout(function () { el.remove(); flash.remove(); }, 320);
    thunder(big);
  }
  function thunder(big) {
    if (!soundOn) { return; }
    var S = sfxCtx(); if (!S) { return; }
    var t = S.ctx.currentTime + 0.01, ctx = S.ctx;
    /* sharp crack */
    var c = noiseSrc(S, t, 0.12), hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 1800;
    var cg = env(S, t, big ? 0.32 : 0.2, 0.002, 0.12); c.connect(hp); hp.connect(cg); send(S, cg, 0.7, 0.4);
    /* rolling rumble */
    var r = noiseSrc(S, t + 0.03, big ? 1.6 : 1.0), lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 220;
    var rg = env(S, t + 0.03, big ? 0.5 : 0.3, 0.05, big ? 1.5 : 0.9); r.connect(lp); lp.connect(rg); send(S, rg, 0.8, 0.3, 0.4);
  }
  var strikeTimer = null;
  function scheduleIdleStrike() {
    clearTimeout(strikeTimer);
    strikeTimer = setTimeout(function () {
      if (spyreOpen() && !gameOver && !document.hidden) { spyreStrike(false); }
      scheduleIdleStrike();
    }, 9000 + Math.random() * 16000);
  }
  scheduleIdleStrike();
  function stinger(kind) {
    if (!soundOn) { return; }
    var S = sfxCtx(); if (!S) { return; }
    var t = S.ctx.currentTime + 0.02;
    if (kind === "cornered") { cornerDread(S, t); } else if (kind === "hitSmall") { smallHit(S, t); }
    else if (kind === "level") { ascendHit(S, t); }
    else if (kind === "spyre") { warHorn(S, t); }
    else if (kind === "smash") { smashHit(S, t); }
    else if (kind === "recall") { recallWarp(S, t); }
    else if (kind === "foresight") { timeWarp(S, t); }
    else if (kind === "angel") { angelLight(S, t); }
    else { doomHit(S, t); }
  }
  function cueSound(which, level) {
    if (!soundOn) { return; }
    var S = sfxCtx();
    if (!S) { return; }
    var t = S.ctx.currentTime + 0.05;
    if (which === "cornered") { return; } /* Cornered! plays its own stinger with the callout */
    else if (which === "warn") { warnSound(S, t + 0.3, level || 0.5); }
    else if (which === "burn") { burnSound(S, t); }
  }
  document.getElementById("music").textContent = musicOn ? "Music: on" : "Music: off";
  document.getElementById("music").addEventListener("click", function () {
    musicOn = !musicOn;
    this.textContent = musicOn ? "Music: on" : "Music: off";
    try { localStorage.setItem("spyre_music", musicOn ? "on" : "off"); } catch (e) {}
  });
  var trackBtn = document.getElementById("trackBtn");
  /* Soundtrack: Random (a new pick each game) -> Orchestra -> Guitar */
  function prefName(p) { return p === "random" ? "Random" : TRACKS[p].name; }
  trackBtn.textContent = "Soundtrack: " + prefName(musicPref);
  trackBtn.addEventListener("click", function () {
    var ids = ["orchestra", "guitar", "epic", "random"], next = ids[(ids.indexOf(musicPref) + 1) % ids.length];
    musicPref = next;
    var want = next === "random" ? musicTrack : next; /* Random keeps the current song until the next game */
    if (want !== musicTrack) {
      if (mus.playing && sfx) { musicStop(sfx, 0.6); }
      musicUseTrack(want);
    }
    mus.picked = true;
    this.textContent = "Soundtrack: " + prefName(next);
    try { localStorage.setItem("spyre_track2", next); } catch (e) {}
  });
  document.getElementById("sound").textContent = soundOn ? "Sound: on" : "Sound: off";
  document.getElementById("sound").addEventListener("click", function () {
    soundOn = !soundOn;
    this.textContent = soundOn ? "Sound: on" : "Sound: off";
    try { localStorage.setItem("spyre_sound", soundOn ? "on" : "off"); } catch (e) {}
    if (soundOn) { var S0 = sfxCtx(); if (S0) { loadEndTheme(S0, function () {}); } }
  });

  /* ---- ambient music: generated live with Web Audio, no files ----
     A low drone that drifts between D, B-flat and C, plus sparse bell
     notes from D dorian ringing into a long reverb, like wind on a ruined
     tower. Off by default; the button starts it (browsers only allow
     sound after a tap). */
  /* ---- dialogue: a narrator, and the computer's taunts, at big moments ---- */
  /* The old in-game dialogue is gone; say() is kept as a no-op so
     existing calls stay harmless. */
  function say() {}
  /* ---- Online chat: a basic back-and-forth with your opponent ---- */
  var chatEl = document.createElement("div");
  chatEl.id = "chat"; chatEl.hidden = true;
  chatEl.innerHTML = '<div id="chatLog" aria-live="polite"></div>' +
    '<form id="chatForm" autocomplete="off"><input id="chatIn" maxlength="200" placeholder="Message your opponent" aria-label="Chat message">' +
    '<button type="submit">Send</button></form>';
  var navEl0 = document.getElementById("nav");
  navEl0.parentNode.insertBefore(chatEl, navEl0.nextSibling);
  var chatLog = document.getElementById("chatLog"), chatIn = document.getElementById("chatIn");
  function chatAdd(who, text, mine) {
    var line = document.createElement("div");
    line.className = "chatLine" + (mine ? " mine" : who ? "" : " sys");
    if (who) { var b = document.createElement("b"); b.textContent = who + ": "; line.appendChild(b); }
    line.appendChild(document.createTextNode(text));
    chatLog.appendChild(line);
    while (chatLog.children.length > 60) { chatLog.removeChild(chatLog.firstChild); }
    chatLog.scrollTop = chatLog.scrollHeight;
  }
  function chatShow(on) {
    chatEl.hidden = !on;
    if (on) { chatLog.innerHTML = ""; chatAdd("", "Chat with your opponent here."); }
  }
  document.getElementById("chatForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var text = chatIn.value.trim().slice(0, 200);
    if (!text || !online || !online.ready) { return; }
    onlineSend({ t: "chat", text: text });
    chatAdd(passNames[online.myColor], text, true);
    chatIn.value = "";
  });
  var musicEl = document.createElement("button"); /* the old built-in background music is retired; its toggle is no longer in the menu */
  var audio = null;
  function startAudio() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) { return null; }
    var ctx = new Ctx();
    var master = ctx.createGain();
    master.gain.value = 0;
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.ratio.value = 3;
    master.connect(comp); comp.connect(ctx.destination);
    /* Big hall reverb from a generated, slowly decaying noise impulse. */
    var len = ctx.sampleRate * 6, imp = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) {
      var d = imp.getChannelData(ch);
      for (var i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
      }
    }
    var verb = ctx.createConvolver(); verb.buffer = imp;
    var wet = ctx.createGain(); wet.gain.value = 0.7;
    verb.connect(wet); wet.connect(master);
    function out(node, dry, rev) {
      var g1 = ctx.createGain(); g1.gain.value = dry;
      var g2 = ctx.createGain(); g2.gain.value = rev;
      node.connect(g1); g1.connect(master);
      node.connect(g2); g2.connect(verb);
    }
    function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
    /* D minor, slow and heroic: i - VI - III - VII  (Dm Bb F C), then
       i - iv - VI - V (Dm Gm Bb A). MIDI notes, low to high. */
    var CHORDS = [
      [38, 50, 53, 57, 62], [34, 46, 53, 58, 62], [41, 53, 57, 60, 65],
      [36, 48, 55, 60, 64], [38, 50, 57, 62, 65], [43, 55, 58, 62, 67],
      [34, 46, 53, 58, 62], [33, 45, 52, 57, 61]
    ];
    var BAR = 7.5; /* seconds per chord */
    /* Strings pad: two detuned saws per note, soft filter, slow swell. */
    function pad(notes, t) {
      notes.slice(1).forEach(function (m) {
        var f = ctx.createBiquadFilter();
        f.type = "lowpass"; f.Q.value = 0.6;
        f.frequency.setValueAtTime(500, t);
        f.frequency.linearRampToValueAtTime(1500, t + BAR * 0.55);
        f.frequency.linearRampToValueAtTime(700, t + BAR + 2);
        var g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.045, t + 2.2);
        g.gain.setValueAtTime(0.045, t + BAR - 0.5);
        g.gain.linearRampToValueAtTime(0.0001, t + BAR + 2.5);
        [-7, 7].forEach(function (det) {
          var o = ctx.createOscillator();
          o.type = "sawtooth"; o.frequency.value = hz(m); o.detune.value = det;
          o.connect(f); o.start(t); o.stop(t + BAR + 2.6);
        });
        f.connect(g); out(g, 0.5, 0.8);
      });
    }
    /* Choir: "aah" voices, saws shaped by two vowel formants, very slow. */
    function choir(notes, t) {
      notes.slice(2).forEach(function (m) {
        var mix = ctx.createGain(); mix.gain.value = 1;
        [[730, 8, 1], [1090, 9, 0.6], [2440, 10, 0.25]].forEach(function (fm) {
          var bp = ctx.createBiquadFilter(); bp.type = "bandpass";
          bp.frequency.value = fm[0]; bp.Q.value = fm[1];
          var fg = ctx.createGain(); fg.gain.value = fm[2];
          [-9, 0, 9].forEach(function (det) {
            var o = ctx.createOscillator(); o.type = "sawtooth";
            o.frequency.value = hz(m + 12); o.detune.value = det;
            var vib = ctx.createOscillator(), vg = ctx.createGain();
            vib.frequency.value = 4.5 + Math.random(); vg.gain.value = 6;
            vib.connect(vg); vg.connect(o.detune);
            o.connect(bp); o.start(t); vib.start(t); o.stop(t + BAR + 3); vib.stop(t + BAR + 3);
          });
          bp.connect(fg); fg.connect(mix);
        });
        var g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.22, t + 3.2);
        g.gain.setValueAtTime(0.22, t + BAR - 0.4);
        g.gain.linearRampToValueAtTime(0.0001, t + BAR + 2.8);
        mix.connect(g); out(g, 0.25, 1.0);
      });
    }
    /* Deep bass: root an octave down, plus a sub sine. */
    function bass(m, t) {
      [[hz(m), "triangle", 0.16], [hz(m) / 2, "sine", 0.2]].forEach(function (v) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = v[1]; o.frequency.value = v[0];
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(v[2], t + 1.5);
        g.gain.setValueAtTime(v[2], t + BAR - 0.6);
        g.gain.linearRampToValueAtTime(0.0001, t + BAR + 1.2);
        o.connect(g); out(g, 0.8, 0.3); o.start(t); o.stop(t + BAR + 1.3);
      });
    }
    /* War drum: pitched-down sine thump with a noise skin. */
    function drum(t, vol) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(95, t);
      o.frequency.exponentialRampToValueAtTime(38, t + 0.9);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
      o.connect(g); out(g, 0.9, 0.6); o.start(t); o.stop(t + 1.7);
      var n = Math.floor(ctx.sampleRate * 0.25), buf = ctx.createBuffer(1, n, ctx.sampleRate);
      var bd = buf.getChannelData(0);
      for (var i = 0; i < n; i++) { bd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); }
      var src = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), ng = ctx.createGain();
      src.buffer = buf; lp.type = "lowpass"; lp.frequency.value = 600; ng.gain.value = vol * 0.5;
      src.connect(lp); lp.connect(ng); out(ng, 0.7, 0.6); src.start(t);
    }
    /* Horn: a slow call on chord tones, warm filtered saw with vibrato. */
    function horn(m, t, dur) {
      var o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      var vib = ctx.createOscillator(), vg = ctx.createGain();
      o.type = "sawtooth"; o.frequency.value = hz(m);
      vib.frequency.value = 5; vg.gain.value = 3; vib.connect(vg); vg.connect(o.detune);
      f.type = "lowpass"; f.frequency.value = 1100; f.Q.value = 1;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.05, t + 0.5);
      g.gain.setValueAtTime(0.05, t + dur - 0.4);
      g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.6);
      o.connect(f); f.connect(g); out(g, 0.35, 1.0);
      o.start(t); vib.start(t); o.stop(t + dur + 0.7); vib.stop(t + dur + 0.7);
    }
    /* Bells: high, sparse, ringing into the hall. */
    function bell(m, t) {
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.04, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 4);
      [1, 2.76].forEach(function (k, j) {
        var o = ctx.createOscillator(), og = ctx.createGain();
        o.frequency.value = hz(m) * k; og.gain.value = j ? 0.3 : 1;
        o.connect(og); og.connect(g); o.start(t); o.stop(t + 4.1);
      });
      out(g, 0.3, 1.0);
    }
    var bar = 0, nextT = ctx.currentTime + 0.2;
    function scheduleBar(t) {
      var ch = CHORDS[bar % CHORDS.length];
      pad(ch, t);
      bass(ch[0], t);
      /* The choir joins after the opening and sings every other pair of bars. */
      if (bar >= 2 && bar % 4 < 2) { choir(ch, t); }
      /* Drums build in after the first pass and mark every other bar. */
      if (bar >= 4 && bar % 2 === 0) {
        drum(t, 0.55); drum(t + BAR * 0.5, 0.3);
        drum(t + BAR * 0.75, 0.22);
      }
      /* Horn call on some bars: two long notes from the chord. */
      if (bar >= 2 && bar % 4 === 2) {
        horn(ch[3] + 12 - 12, t + 0.8, 2.6);
        horn(ch[4], t + 3.6, 3.2);
      }
      if (Math.random() < 0.6) { bell(ch[2 + Math.floor(Math.random() * 3)] + 24, t + 1 + Math.random() * 4); }
      bar++;
    }
    var timer = setInterval(function () {
      if (ctx.state !== "running") { return; }
      while (nextT < ctx.currentTime + 2) { scheduleBar(nextT); nextT += BAR; }
    }, 400);
    return { ctx: ctx, master: master, timer: timer, on: false,
      resync: function () { nextT = Math.max(nextT, ctx.currentTime + 0.2); } };
  }
  /* Music is off by default (Menu > Music). Browsers only allow sound
     after a tap, so turning it on fades it in. */
  var musicWanted = false; /* off by default; Menu > Music turns it on */
  function setMusic(on) {
    musicWanted = on;
    if (!audio) { audio = startAudio(); }
    if (!audio) { musicEl.textContent = "Music: n/a"; return; }
    if (audio.on === on) { musicEl.textContent = on ? "Music: on" : "Music: off"; return; }
    var t = audio.ctx.currentTime;
    audio.on = on;
    if (audio.on) {
      audio.ctx.resume().then(audio.resync);
      audio.master.gain.cancelScheduledValues(t);
      audio.master.gain.setTargetAtTime(0.8, t, 2); /* slow fade in */
    } else {
      audio.master.gain.cancelScheduledValues(t);
      audio.master.gain.setTargetAtTime(0, t, 0.4);
      setTimeout(function () { if (!audio.on) { audio.ctx.suspend(); } }, 2000);
    }
    musicEl.textContent = audio.on ? "Music: on" : "Music: off";
  }
  musicEl.addEventListener("click", function () { setMusic(!musicWanted); });
  musicEl.textContent = "Music: off";
  function firstTap() {
    document.removeEventListener("pointerdown", firstTap, true);
    if (musicWanted && !(audio && audio.on)) { setMusic(true); }
    if (soundOn) { sfxCtx(); }
  }
  document.addEventListener("pointerdown", firstTap, true);

  buildPalette();
  buildBoard();
  reset();
}
