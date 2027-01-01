/* Pictures for the names in skin-names.js. A layer is "colour path": A B C are the palette, w white, k dark, *n strokes instead of filling, ~ also draws the mirror image, ox,y,r is a circle. */
const COMMON = {
  coin: 'A o0,0,12|B o0,0,9|A M-2-6H2V6H-2z', crown: 'A M-13 9L-14-7L-6 0L0-12L6 0L14-7L13 9z|B M-13 9H13V13H-13z|C o0,4,2.4', ring: 'A*4 M0-4A8.5 8.5 0 1 1-.1-4|B M0-14L6-9L0-3L-6-9z',
  heart: 'A M0 12Q-15 1-11-6Q-5-13 0-6Q5-13 11-6Q15 1 0 12z|w M-8-5Q-6-9-3-7Q-6-5-7-2z', star: 'A M0-14L4-5L14-4L6 3L9 13L0 7L-9 13L-6 3L-14-4L-4-5z', key: 'A*3.4 M-6-12A5.5 5.5 0 1 1-6.1-12|A*3.4 M-3-3L10 10|A*3 M5 5L9 1M9 9L13 5',
  bell: 'A M0-13Q9-12 9 0L13 8H-13L-9 0Q-9-12 0-13z|B o0,11,3|w M-5-6Q-5-9-2-10L-3 0H-5z', shield: 'A M0-14L12-9Q13 6 0 14Q-13 6-12-9z|B M0-9L7-6Q8 4 0 9z', skull: 'A M0-13Q12-13 12-2Q12 4 7 5V11H-7V5Q-12 4-12-2Q-12-13 0-13z|~k o5,-2,3.4|k M0 2L2 5H-2z',
  eye: 'w M-14 0Q0-15 14 0Q0 15-14 0z|A o0,0,6.5|k o0,0,3|w o2,-2,1.4', clock: 'A o0,0,13|w o0,0,10|k*2 M0-7V0L5 3', ghost: 'A M0-13Q10-13 10-2V12L5 8L0 12L-5 8L-10 12V-2Q-10-13 0-13z|~k o4,-3,2', moon: 'A M5-13Q-12-11-11 2Q-9 14 6 12Q-4 6-3-2Q-2-9 5-13z',
  drop: 'A M0-14Q11 0 9 6Q6 13 0 13Q-6 13-9 6Q-11 0 0-14z|w M-5 4Q-5 8-1 10Q-7 10-7 5z', lantern: 'B M-7-8H7V-5H-7zM-8 9H8V13H-8z|A M-7-5H7L8 9H-8z|w M0-3Q4 2 3 5Q0 9-3 5Q-4 2 0-3z|B*2 M-5-8Q0-17 5-8', wheel: 'A*4 M0-9A9 9 0 1 1-.1-9|B*2.4 M0-14V14M-14 0H14M-10-10L10 10M10-10L-10 10|A o0,0,3.5',
  map: 'A M-13-9L-4-12L5-9L13-12V9L5 12L-4 9L-13 12z|B*1.6 M-9 4Q-4-4 1 2|C*2.4 M5-5L10 0M10-5L5 0', jar: 'C M-8-13H8V-8H-8z|A M-9-8H9V11Q9 13 6 13H-6Q-9 13-9 11z|B M-9 1H9V11Q9 13 6 13H-6Q-9 13-9 11z|w M-6-5H-4V8H-6z', mask: 'A M-13-6Q0-10 13-6Q12 8 5 7L0 3L-5 7Q-12 8-13-6z|~k M3-3Q9-5 9 0Q5 3 3-3z|B M0-8L4-14L0-12L-4-14z',
  lens: 'A*3 M-3-12A8 8 0 1 1-3.1-12|w o-3,-4,5.5|B*4 M4 3L12 12', cube: 'A M0-13L12-7L0-1L-12-7z|B M-12-7L0-1V13L-12 7z|C M12-7L0-1V13L12 7z', web: 'A*1.6 M0-14V14M-14 0H14M-10-10L10 10M10-10L-10 10|B*1.6 M0-6L4-4L6 0L4 4L0 6L-4 4L-6 0L-4-4zM0-11L8-8L11 0L8 8L0 11L-8 8L-11 0L-8-8z|C o0,0,2.6',
  sword: 'A M0-14L3-9V5H-3V-9z|B M-7 5H7V8H-7z|C M-2 8H2V14H-2z', bottle: 'C M-3-14H3V-10H-3z|A M-3-10H3V-5Q9-2 9 4V11Q9 13 7 13H-7Q-9 13-9 11V4Q-9-2-3-5z|B M-9 4H9V11Q9 13 7 13H-7Q-9 13-9 11z|w o-4,1,1.6', hat: 'A M-7 5L-3-12L7-13L5-7L8 5z|B M-14 5Q0 1 14 5Q0 14-14 5z|C M-6 1H7V4H-7z', bolt: 'A M4-14L-9 2H-1L-4 14L9-3H1z',
  cloud: 'A M-8 8Q-15 6-12 0Q-10-4-6-3Q-4-11 4-9Q10-7 9-2Q15 0 12 6Q10 8 8 8z|w M-8 1Q-8-2-4-1Q-6 0-7 3z', sun: 'B*2.6 M0-14V-10M0 10V14M-14 0H-10M10 0H14M-10-10L-7-7M7 7L10 10M10-10L7-7M-7 7L-10 10|A o0,0,8|w o-3,-3,2',
};
Object.assign(COMMON, {
  swirl: 'A*3.4 M12-6Q8-14-1-13Q-13-11-13 0Q-12 12 0 12Q10 11 9 1Q7-7-1-6Q-7-4-5 2Q-3 5 1 4|B o0,0,2', snow: 'A*2.6 M0-14V14M-12-7L12 7M-12 7L12-7|B*2 M-4-11L0-7L4-11M-4 11L0 7L4 11M-11.5-2L-6-3.5L-7.5-9M11.5 2L6 3.5L7.5 9M-11.5 2L-6 3.5L-7.5 9M11.5-2L6-3.5L7.5-9',
  burst: 'A M0-15L3-6L11-11L6-3L15 0L6 3L11 11L3 6L0 15L-3 6L-11 11L-6 3L-15 0L-6-3L-11-11L-3-6z|w o0,0,3.6', aura: 'A*2.4 M0-13A13 13 0 1 1-.1-13|B M3-10L-7 2H-1L-3 10L7-2H1z', wave: 'A M-14 11Q-13-10 2-12Q13-11 12-3Q7-8 3-4Q0 2 14 6V11z|w*2 M-9 6Q-7-6 2-8',
  magnet: 'A M-11-12H-4V1Q-4 5 0 5Q4 5 4 1V-12H11V2Q10 13 0 13Q-10 13-11 2z|w M-11-12H-4V-7H-11zM4-12H11V-7H4z', boot: 'A M-8-13H3V3L12 6Q14 12 11 12H-8z|B M-8 9H12V13H-8z|C M-9-14H4V-10H-9z', target: 'A*2.4 M0-9A9 9 0 1 1-.1-9|B*2.4 M0-14V-5M0 5V14M-14 0H-5M5 0H14|C o0,0,2.5',
  hourglass: 'B M-9-14H9V-10H-9zM-9 10H9V14H-9z|w M-7-10H7Q6-3 1 0Q6 3 7 10H-7Q-6 3-1 0Q-6-3-7-10z|A M-4-5H4L0 0zM0 3L5 10H-5z', grow: 'B o0,0,4.5|A M-14-14H-5L-8-11L-4-7L-7-4L-11-8L-14-5zM14-14V-5L11-8L7-4L4-7L8-11L5-14zM-14 14V5L-11 8L-7 4L-4 7L-8 11L-5 14zM14 14H5L8 11L4 7L7 4L11 8L14 5z', fuse: 'A o-5,2,8.5|B o5,2,8.5|w M0-5Q5 2 0 9Q-5 2 0-5z|C M0-15L2-10L7-9L2-7L0-2L-2-7L-7-9L-2-10z',
});
const PICTURES = {
  ink: { chest: 'A M-13-3Q-13-12-6-12H6Q13-12 13-3zM-13-1H13V11H-13z|B M-8-12H-5V11H-8zM5-12H8V11H5z|C M-3-6H3V3H-3z|k o0,-1,1.3' },
  sea: {
    shell: 'A M0 11L-13-3Q-10-13 0-13Q10-13 13-3z|B*1.6 M0 11V-12M0 11L-7-10M0 11L7-10|B M-5 9H5V13H-5z', pearl: 'C M-13 2Q0 16 13 2Q8 14 0 14Q-8 14-13 2z|A o0,-2,9|w o-3,-5,2.6', anchor: 'A*3 M0-7V12M-7-4H7M-12 3Q-9 12 0 12Q9 12 12 3|A*2.6 M0-13A3 3 0 1 1-.1-13|B M-15 5L-12-1L-8 4zM15 5L12-1L8 4z',
    hook: 'A*3.2 M3-8V4Q3 12-4 12Q-10 11-10 4L-6 6|B*2.4 M3-13A2.5 2.5 0 1 1 2.9-13', coral: 'A*3.6 M0 13V-6M0 6L-8 0V-8M0 2L8-4V-11M-8-2L-12-6M0-2L-4-10|B o-8,-9,2.2|B o8,-12,2.2|B o-4,-11,2.2|B o-12,-7,2', kelp: 'A*3.4 M-5 13Q-10 6-5 0Q0-6-5-13M5 13Q0 7 5 1Q10-5 5-11|B M-6 4L-13 1L-6-1zM6 4L13 1L6-1zM-3-5L4-8L-3-10z',
    starfish: 'A M0-14Q3-5 13-5Q6 1 9 12Q0 7-9 12Q-6 1-13-5Q-3-5 0-14z|B o0,0,2|B o0,-7,1.4|B o6,-2,1.4|B o-6,-2,1.4|~k o2.5,-3,1.1', urchin: 'A*2 M0-14V14M-14 0H14M-10-10L10 10M10-10L-10 10M-5-13L5 13M5-13L-5 13|A o0,0,8|~w o3,-1,2|~k o3,-1,1', crab: 'A*2 M-8 6L-13 11M8 6L13 11|~A M7-3Q8-12 14-12Q11-9 14-7Q13 0 8 1z|A M-10 3Q-9-5 0-5Q9-5 10 3Q8 10 0 10Q-8 10-10 3z|~w o3,-5,2.2|~k o3,-5,1.1',
    fish: 'B M-6 0L-14-8L-12 0L-14 8z|A M-8 0Q0-11 9-4Q14 0 9 4Q0 11-8 0z|C M-1-7L4-12L6-6z|w o7,-2,2.4|k o7.5,-2,1.2', shark: 'A M-14 10Q-8-12 9-13Q3-3 8 10z|B M-14 10H8L6 4Q-4 3-11 5z', whale: 'A M-13 1Q-12-9 0-9Q9-8 10 0Q14-1 14-7Q8-8 14-12Q14-9 14-7Q16 8 2 10Q-12 11-13 1z|B M-13 3Q-3 6 5 5Q-1 11-6 9Q-12 8-13 3z|k o-6,-2,1.4|C*2 M-4-9Q-4-14-8-13M-4-9Q-4-14 0-13',
    eel: 'A*5 M-12 9Q-6-2 0 4Q6 10 9 1Q11-6 4-10|B*1.6 M-10 7Q-6 0 0 5Q6 9 8 0|w o4,-10,1.8|k o4,-10,.9', octopus: 'A*3 M-6 4Q-12 6-12 12M-2 5Q-5 9-4 13M2 5Q5 9 4 13M6 4Q12 6 12 12|A M-9-3Q-9-13 0-13Q9-13 9-3Q8 6 0 6Q-8 6-9-3z|~w o3.5,-3,2.4|~k o3.5,-3,1.2', squid: 'A*2.4 M-4 4L-7 13M-1 4L-2 14M1 4L2 14M4 4L7 13|B M-4-8L-10-3L-5-1zM4-8L10-3L5-1z|A M0-14Q8-6 5 5H-5Q-8-6 0-14z|~k o2.4,0,1.3',
    turtle: 'B o0,-11,3.4|~B M7-7L13-10L10-2zM7 6L13 10L8 10z|A o0,1,10|B*1.6 M0-6L5-2V4L0 8L-5 4V-2z', jelly: 'B*2 M-7 1Q-10 7-6 13M-2 2Q-4 8-1 13M3 2Q5 8 2 13M7 1Q10 7 6 13|A M-12 2Q-12-13 0-13Q12-13 12 2Q6-1 0 2Q-6-1-12 2z|~k o4,-4,1.4', bubble: 'A o-2,2,10|w o-6,-2,2.6|B o9,-9,4.5|w o8,-10,1.3',
    wave: 'A M-14 11Q-13-10 2-12Q13-11 12-3Q7-8 3-4Q0 2 14 6V11z|w*2 M-9 6Q-7-6 2-8', trident: 'A*3 M0 14V-13M-9-12V-6Q-9 0 0 0Q9 0 9-6V-12|B M0-15L3-10H-3zM-9-14L-6-9H-12zM9-14L12-9H6z', helmet: 'A o0,0,13|B o0,1,8.5|w M-5 0Q-4-5 0-5Q-3-2-3 1z|C M-12 10H12V14H-12z', compass: 'A o0,0,13|w o0,0,10|B M0-8L3 0H-3z|k M0 8L3 0H-3z',
    chest: 'A M-13-3Q-13-13 0-13Q13-13 13-3zM-13-1H13V11H-13z|B M-13-3H13V-.5H-13zM-13 8H13V11H-13z|C M0 5L-6-3Q-5-8 0-8Q5-8 6-3z|B*1 M0 5V-7M0 5L-3-7M0 5L3-7', net: 'A*1.6 M-11-9L3 13M-5-11L9 9M2-12L12 3M11-9L-3 13M5-11L-9 9M-2-12L-12 3|B*2.6 M-13-8Q0-15 13-8', harpoon: 'B*3 M-12 12L6-6|A M14-14L10-1L1-10z|C*2 M-12 12Q-4 14-2 8', tooth: 'A M-9-12Q0-8 9-12Q8 4 0 14Q-8 4-9-12z|w M-5-8Q-4 0-1 6Q-6 0-6-8z', sail: 'A M1-14Q14-4 11 6H1z|B M-2-9Q-10-1-10 6H-2z|C M-13 8H13L8 13H-8z',
  },
  neon: {
    chest: 'A M-13-3L-9-12H9L13-3zM-13-3H13V11H-13z|B M-4-7H4V3H-4z|C*2 M-10 7H-5M5 7H10M0-4V0',
    chip: 'A*2 M-13-5H13M-13 0H13M-13 5H13M-5-13V13M0-13V13M5-13V13|A M-9-9H9V9H-9z|B M-4-4H4V4H-4z', core: 'A o0,0,13|B o0,0,8|C o0,0,3', battery: 'B M-4-14H4V-10H-4z|A M-8-10H8V13H-8z|C M-4 9V4H4V9zM-4 1V-4H4V1z', antenna: 'A M0-4L9 13H-9z|B o0,-6,3|B*2 M-6-12Q-10-6-6 0M6-12Q10-6 6 0|C*2 M-10-14Q-16-6-10 2M10-14Q16-6 10 2', laser: 'A M-13 4H1V11H-13z|B M1 5H5V10H1z|C*2.6 M5 7H14M3 1L12-8M-2 0L2-13',
    drone: '~A M6-3L13-9|~B M7-11H15V-8H7z|A M-8-4H8L5 7H-5z|C o0,1,3', disc: 'A o0,0,13|B o0,0,5|k o0,0,2|w*1.6 M-9-4Q-6-9-2-10', lock: 'B*3 M-6-2V-7Q-6-13 0-13Q6-13 6-7V-2|A M-10-2H10V13H-10z|C o0,5,3', pixel: 'A M-12-12H-4V-4H-12zM4-4H12V4H4z|B M-4-4H4V4H-4zM4-12H12V-4H4z|C M-12 4H-4V12H-12zM4 4H12V12H4z', grid: 'A*2 M-13-13H13V13H-13zM-4-13V13M4-13V13M-13-4H13M-13 4H13|B M-4-4H4V4H-4z',
    prism: 'A M0-12L13 10H-13z|w*2 M-15 2L-3 0|B*2 M4 0L15-4|C*2 M4 3L15 4', pulse: 'A*2.6 M-14 1H-7L-3-10L3 11L6 1H14', node: 'B*2 M0 0L0-10M0 0L9 7M0 0L-9 7|A o0,0,5|C o0,-10,3.5|C o9,7,3.5|C o-9,7,3.5', plug: 'B*3 M-4-13V-7M4-13V-7|A M-9-7H9V0Q9 7 2 7H-2Q-9 7-9 0z|C*2.6 M0 7V14', fan: 'A M0 0Q-4-14 6-13Q9-6 0 0Q14-4 13 6Q6 9 0 0Q4 14-6 13Q-9 6 0 0Q-14 4-13-6Q-6-9 0 0z|B o0,0,3',
    gear: 'A M-3-14H3L4-9L9-12L13-8L9-4L14-3V3L9 4L12 9L8 13L4 9L3 14H-3L-4 9L-9 12L-13 8L-9 4L-14 3V-3L-9-4L-12-9L-8-13L-4-9z|B o0,0,4.5', robot: 'C*2 M0-9V-14|A M-10-9H10V9H-10z|~B o4.5,-2,2.8|C M-5 4H5V6H-5z|~A M10-3H13V4H10z', virus: 'A*2.4 M0-14V14M-14 0H14M-9-9L9 9M9-9L-9 9|A o0,0,8|B o-3,-2,2|B o3,2,2.5', rocket: 'A M0-14Q8-6 6 6H-6Q-8-6 0-14z|~B M5 0L11 8L5 8z|C M-3 7H3L0 14z|w o0,-4,2.6',
    magnet: 'A M-11-12H-4V1Q-4 5 0 5Q4 5 4 1V-12H11V2Q10 13 0 13Q-10 13-11 2z|B M-11-12H-4V-7H-11zM4-12H11V-7H4z', visor: 'A M-13-6H13L10 6H3L0 2L-3 6H-10z|B*2 M-9-2H9', cursor: 'A M-8-13L10 2L2 3L7 12L2 14L-2 5L-8 10z', speaker: 'A M-8-14H8V14H-8z|B o0,5,5|C o0,-7,3', diamond: 'A M-8-10H8L14-2L0 14L-14-2z|B M-8-10L0-2L8-10zM0-2L-4 4L0 12L4 4z', blade: 'A M10-14L13-10L-3 7L-7 3z|B*3 M-9 1L-1 9|C*3 M-6 5L-12 12', portal: 'A*3 M0-13Q9-12 9 0Q9 12 0 13Q-9 12-9 0Q-9-12 0-13z|B*2 M0-8Q5-7 5 0Q5 7 0 8Q-5 7-5 0Q-5-7 0-8z|C o0,0,2',
    wing: 'A M-12 10Q-10-10 13-13Q12-7 7-5Q10-3 5 0Q7 2 1 5Q0 9-12 10z|B*1.6 M-9 7Q-4-5 8-9', target: 'A*2.4 M0-9A9 9 0 1 1-.1-9|B*2.4 M0-14V-5M0 5V14M-14 0H-5M5 0H14|C o0,0,2.5', flame: 'A M1-14Q12-3 9 6Q5 13 0 13Q-7 13-9 6Q-10-1-4-6Q-2-1 0-3Q3-8 1-14z|B M0 1Q5 6 3 10Q0 12-3 10Q-5 6 0 1z',
  },
  paper: {
    chest: 'A M-13-2Q-12-12 0-12Q12-12 13-2zM-12 0H12L10 11H-10z|B*1.5 M-6-10V-3M0-11V-3M6-10V-3M-11 4H11M-10 8H10|C o0,-4,2.6|C o4,-1,2.6|C o2.5,3.5,2.6|C o-2.5,3.5,2.6|C o-4,-1,2.6|w o0,0,2.2',
    pollen: 'A o0,0,5.5|B o-9,-5,3|B o8,-8,3.4|B o9,6,3|B o-6,9,3.4|w o-1.5,-2,1.6', dandelion: 'B*2 M0 2V15|A*1.5 M0-4L0-15M0-4L8-12M0-4L11-4M0-4L8 4M0-4L-8 4M0-4L-11-4M0-4L-8-12|A o0,-15,1.8|A o8,-12,1.8|A o11,-4,1.8|A o8,4,1.8|A o-8,4,1.8|A o-11,-4,1.8|A o-8,-12,1.8|C o0,-4,2.8',
    leaf: 'A M-11 12Q-13-10 12-13Q13 10-11 12z|B*2 M-11 12L6-7M-4 5L-5-3M0 1L8 1', flower: 'A o0,-7,5|A o7,-2,5|A o4,6,5|A o-4,6,5|A o-7,-2,5|B o0,0,4.5', seed: 'A M0-13Q10-2 7 7Q4 13 0 13Q-4 13-7 7Q-10-2 0-13z|B*1.6 M0-7V9M-3-1V8M3-1V8', acorn: 'A M-8-2H8Q8 9 0 13Q-8 9-8-2z|B M-10-2Q-10-10 0-10Q10-10 10-2z|B*2.4 M0-10L2-14', mushroom: 'C M-4 0H4L6 12H-6z|A M-13 1Q-12-12 0-12Q12-12 13 1z|w o-5,-4,2.4|w o3,-7,2.6|w o8,-2,1.7',
    snail: 'C M-12 11Q-14 3-10-4H-7Q-9 4-4 6H12Q14 10 11 12z|A o3,0,9|B*2 M3 0Q6-3 7 1Q6 6 1 5Q-4 2-1-3Q4-8 9-3', bee: '~w M1-4Q9-15 13-9Q13-3 2-1z|A M0-7Q8-4 7 5Q4 12 0 13Q-4 12-7 5Q-8-4 0-7z|k M-7 0H7V3H-7zM-6 7H6L4 10H-4z|k o0,-8,3.6', butterfly: '~A M1-1Q6-14 14-10Q14 0 1 2z|~B M1 2Q12 1 10 10Q5 13 1 5z|k M-1.5-7H1.5V10H-1.5z', ladybird: 'k o0,-8,5|A o0,2,11|k*1.8 M0-9V13|~k o5,0,2.2|~k o4,7,2', spider: 'k*2 M-4-2L-12-9M-5 2H-14M-4 5L-12 11M4-2L12-9M5 2H14M4 5L12 11|A o0,4,7|B o0,-5,4.5|~w o1.7,-6,1.2',
    pot: 'A M-9-2H9L6 13H-6z|B M-11-6H11V-1H-11z|C*2.6 M0-6V-13M0-9L-5-13M0-9L5-13', can: 'A M-8-4H7V12H-8z|B*2.6 M7 6L14-5M-8-2Q-15 1-8 8|B*2.4 M-6-4Q0-13 5-4|C o14,-6,2.5', shovel: 'B*3 M-9-12L2 1|B*3 M-13-9L-5-15|A M0-1L5-4Q13 4 12 13Q3 13-3 4z', rake: 'B*2.6 M-11 13L4-3|A*2.6 M-3-9L10 3M-3-9L1-13M1-5L5-9M5-1L9-5M10 3L14-1', shears: 'A M-1 1L8-14Q10-6 2 3zM1 1L-8-14Q-10-6-2 3z|B*2.6 M2 2Q10 3 8 10Q3 14 0 3M-2 2Q-10 3-8 10Q-3 14 0 3',
    fence: 'A M-12-7L-9-12L-6-7V12H-12zM-3-7L0-12L3-7V12H-3zM6-7L9-12L12-7V12H6z|B M-14-3H14V0H-14zM-14 6H14V9H-14z', boot: 'A M-8-13H3V3L12 6Q14 12 11 12H-8z|B M-8 9H12V13H-8z|C M-9-14H4V-10H-9z', glove: 'A M-7 12V0L-11-4Q-10-9-6-5V-11Q-4-14-2-11V-12Q0-15 2-12V-10Q5-13 6-9V-6Q9-8 9-4L7 12z|B M-8 8H8V13H-8z', apple: 'A M0-6Q10-10 11 1Q9 13 3 12Q0 10-3 12Q-9 13-11 1Q-10-10 0-6z|C*2 M0-6L1-12|B M1-10Q7-15 10-11Q6-7 1-10z', berry: 'A o0,3,9|B M0-3L7-8L2-9L0-14L-2-9L-7-8z|w o-3,1,1.3|w o3,2,1.3|w o0,7,1.3', pumpkin: 'A o-6,2,8|A o6,2,8|B o0,2,8|C M-2-6L0-13H4L2-6z', carrot: 'A M-6-6H6L0 14z|B M0-6L-8-13L-3-12L0-15L3-12L8-13z|B*1.4 M-4-1H1M4 3H0',
    bird: 'A M-13 2Q-6 0-3-6Q2-13 8-8L13-6L8-3Q9 8-2 9Q-9 9-13 2z|B M-5 0Q2-2 4 2Q0 7-5 0z|k o6,-6,1.4', nest: 'w o-4,-1,5|A o3,-2,5.5|B M-14 1H14Q11 12 0 12Q-11 12-14 1z|C*1.6 M-11 4L10 7M-7 9L12 3', feather: 'A M12-13Q14 2-2 9L-7 7Q-9-8 12-13z|B*1.8 M9-10L-12 13M0 0L-5-1M4-4L9-3M-2 3L4 4', stone: 'A M-12 9L-14 0L-6-9H5L13-1L11 9z|B M-6-9L-2 0L-12 9L-14 0z', kite: 'A M0-14L10-3L0 8L-10-3z|B M0-14L10-3H0z|C*2 M0 8Q6 10 1 14', windmill: 'C M-2 0H2L4 14H-4z|A M0-1L-2-13L7-10zM1 0L13-2L10 7zM0 1L2 12L-7 9zM-1 0L-13 2L-10-7z|B o0,0,2.6', basket: 'B*2.6 M-9-1Q0-20 9-1|A M-13-1H13L9 12H-9z|B*1.6 M-11 3H11M-10 8H10M-5-1L-3 12M5-1L3 12',
  },
  library: {
    chest: 'A M-13-12H13V11H-13z|w M-11-3H11V0H-11z|B M-13-12H-7V-9H-10V-6H-13zM13-12H7V-9H10V-6H13zM-13 11H-7V8H-10V5H-13zM13 11H7V8H10V5H13z|C M-3-6H3V4H-3z|k o0,-2,1.3|k M-.8-2H.8V2H-.8z',
    book: 'A M-10-13H8Q11-13 11-10V13H-7Q-10 13-10 10z|w M-7 8H11V11H-7z|B M-4-8H6V-3H-4z', scroll: 'w M-8-10H8V10H-8z|A M-11-13H11V-8H-11zM-11 8H11V13H-11z|k*1.4 M-5-4H5M-5 0H5M-5 4H2', quill: 'A M13-14Q12 2-3 7L-6 4Q-5-9 13-14z|B*2 M9-10L-12 13', inkwell: 'A M-10 0H10V11Q10 13 8 13H-8Q-10 13-10 11z|B M-5-6H5V0H-5z|C*2.4 M2-6L9-14|w M-7 3H-5V9H-7z', candle: 'w M-5-3H5V11H-5z|A M0-14Q6-7 3-4H-3Q-6-7 0-14z|B M-10 10H10V13H-10z', bookmark: 'A M-7-14H7V13L0 6L-7 13z|B o0,-6,3',
    spectacles: 'A*2.6 M-7-5A5.5 5.5 0 1 1-7.1-5M7-5A5.5 5.5 0 1 1 6.9-5M-2-1Q0-3 2-1M-12-1L-14-6M12-1L14-6|w o-7,0.5,3.5|w o7,.5,3.5', lamp: 'A M-6-12H6L12 0H-12z|B M-1.5 0H1.5V10H-1.5zM-7 10H7V13H-7z|C M-7 2H7L5 4H-5z', hourglass: 'B M-9-14H9V-10H-9zM-9 10H9V14H-9z|w M-7-10H7Q6-3 1 0Q6 3 7 10H-7Q-6 3-1 0Q-6-3-7-10z|A M-4-5H4L0 0zM0 3L5 10H-5z', raven: 'A M-13 9L-4-4Q-2-12 5-10L13-7L7-4Q8 5-1 7L-5 6z|B M-6 1Q2-2 3 2Q-1 6-6 1z|w o5,-7,1.3|C*1.8 M0 7V13M3 6V13', cat: 'A M-9-14L-4-8H4L9-14L10 2Q8 11 0 11Q-8 11-10 2z|~B o4.5,-1,2.4|~k M3.7-3H5.2V1H3.7z|C M-2 4H2L0 6z',
    bat: '~A M1-2Q6-12 14-9Q12-4 13 3Q9 0 7 4Q4 1 1 6z|B M-3-8L-1-5H1L3-8L4 2Q0 9-4 2z|~w o1.6,-2,1.1', mouse: 'C*2 M9 7Q15 5 12-3|~B o6,-6,4.5|A M0-7Q9-4 9 5Q7 11 0 11Q-7 11-9 5Q-9-4 0-7z|~k o3,0,1.3|C o0,5,1.6', letter: 'A M-13-8H13V9H-13z|B*2 M-13-8L0 3L13-8|C o0,2,3.6', stamp: 'B M-4-14H4L2 0H-2z|A M-9 0H9V7H-9z|C M-11 9H11V13H-11z', globe: 'A o0,-2,10|B M-6-8Q0-11 2-6Q-2 0-6-2zM2-1Q8-3 7 3Q3 7 1 3z|C*2.4 M0-14Q15-12 12 4Q8 11-4 10M0 10V14M-7 14H7',
    chair: 'A M-9-14H9V2H-9z|B M-11 2H11V6H-11z|A*3 M-9 6V14M9 6V14|C o0,-6,3.5', mirror: 'A M0-14Q10-13 9-3Q8 5 0 5Q-8 5-9-3Q-10-13 0-14z|w M0-11Q7-10 6-3Q5 2 0 2Q-5 2-6-3Q-7-10 0-11z|B M-2 5H2L3 14H-3z', crystal: 'B M-9 8H9L11 13H-11z|A o0,-2,11|w o-4,-6,3|C o3,1,2', wand: 'B*3.4 M-12 12L4-4|A M8-15L10-9L15-8L10-5L9 1L6-4L0-5L5-8z', potion: 'C M-3-14H3V-11H-3z|w M-3-11H3V-4L11 9Q11 13 8 13H-8Q-11 13-11 9L-3-4z|A M-7 3H7L11 9Q11 13 8 13H-8Q-11 13-11 9z|B o-2,8,1.7|B o4,6,1.3',
    page: 'w M-10-13H5L10-8V13H-10z|A M5-13L10-8H5z|k*1.6 M-6-5H4M-6 0H6M-6 5H6M-6 9H1', shelf: 'A M-14 8H14V12H-14z|B M-12-10H-7V8H-12zM3-8H8V8H3z|C M-6-13H-2V8H-6zM-1-6H2V8H-1z|A M9-10L13-9L13 8H9z', ladder: 'A*3 M-6-14L-9 14M6-14L9 14|B*2.4 M-7-8H7M-7-1H7M-8 6H8', card: 'A M-9-13H9V13H-9z|w M-6-10H6V10H-6z|B M0-6L5 0L0 6L-5 0z',
  },
  candy: {
    chest: 'A M-13-2Q-13-12-5-12H5Q13-12 13-2zM-12 0H12V11H-12z|w M-13-2Q-13-12-5-12H5Q13-12 13-2V0Q11 4 9 0Q7 6 4 0Q0 4-3 0Q-6 6-8 0Q-11 4-13 0z|B M-10 6H-6V11H-10zM6 6H10V11H6z|C o0,-4,4|w o-1.4,-5.4,1.1',
    lollipop: 'w*3 M0 3V15|A o0,-4,10|B*2.6 M0-4Q4-7 5-2Q3 4-3 2Q-8-3-3-9Q3-13 8-8', gumdrop: 'A M-11 11Q-10-12 0-12Q10-12 11 11Q0 14-11 11z|w o-4,-3,1.3|w o3,2,1.3|w o-1,7,1.3|w o4,-5,1.2', donut: 'B o0,0,13|A o0,-.5,11|B o0,0,4.5|k o0,.5,3|w*2 M-7-3L-5-5M6-6L8-4M7 4L5 6M-6 5L-8 4', cupcake: 'B M-8 2H8L6 13H-6z|A M-11 3Q-14-4-6-5Q-6-12 1-12Q7-11 6-5Q14-4 11 3z|C o1,-13,2.8', cookie: 'A o0,0,13|k o-4,-5,2.2|k o5,-3,2|k o-6,4,2|k o3,6,2.4|k o0,0,1.4',
    cake: 'A M-13-2L10-10L13-2V11H-13z|B M-13-2L10-10L13-2z|w M-13 3H13V6H-13z|C o8,-11,3', cane: 'w*6 M-5 13V-5Q-5-12 1-12Q8-12 8-5V-3|A*2.6 M-8 11L-2 7M-8 4L-2 0M-8-4L-2-6M-2-14L2-9M5-11L10-7', toffee: '~B M7 0L14-7V7z|A M-8-7H8V7H-8z|w M-3-7H1L-1 7H-5z', truffle: 'B M-12 5H12L9 12H-9z|A o0,-1,9.5|w*1.8 M-6-4Q-2 0 1-6Q3 0 7-3', jellybean: 'A M-11 3Q-14-9-3-11Q5-13 4-6Q3-2 8-3Q14-3 12 5Q8 13-2 12Q-10 11-11 3z|w M-8-1Q-8-7-3-8Q-6-4-6 0z', bear: '~A o6,-10,3.8|~A o9,2,3.5|~A o5,11,4|A o0,-6,7.5|A o0,5,8|~k o2.6,-7,1.2|k o0,-4,1',
    gum: 'C M-6 7H6L8 14H-8z|w o0,-3,11|A o-4,-1,3|B o3,-5,3|C o3,3,3|A o-2,-8,2.4', marshmallow: 'w M-10-7Q-10-12 0-12Q10-12 10-7V7Q10 12 0 12Q-10 12-10 7z|A M-10-3H10V1H-10z|B M-10 4H10V7H-10z', popcorn: 'A M-9-2H9L6 13H-6z|w M-4-2H0V13H-3zM4-2H7L5 13H3z|C o-6,-5,4|C o0,-8,4.5|C o6,-5,4', sundae: 'B M-10 0H10L4 9H-4zM-6 11H6V14H-6zM-1 8H1V12H-1z|A o-5,-3,5.5|w o5,-3,5.5|A o0,-8,5|C o0,-13,2', cone: 'B M-8-1H8L0 14z|A o0,-6,8|C o0,-14,2.4|w o-3,-8,1.8', waffle: 'A M-12-12H12V12H-12z|B M-8-8H-2V-2H-8zM2-8H8V-2H2zM-8 2H-2V8H-8zM2 2H8V8H2z|C M-3-10H4V-4Q0 1-3-4z',
    pretzel: 'A*4 M0 12Q-15 6-12-5Q-7-13 0-3Q7-13 12-5Q15 6 0 12M0-3L-7 10M0-3L7 10|w o-9,-2,1.1|w o9,-2,1.1|w o0,11,1.1', macaron: 'A M-12-1Q-12-11 0-11Q12-11 12-1zM-12 3H12Q12 11 0 11Q-12 11-12 3z|B M-13-2H13V4H-13z', cherry: 'C*2 M-5 4Q-3-8 6-13M6 4Q6-6 6-13|A o-5,7,6|A o7,6,5.5|w o-7,5,1.5|C M6-13Q0-15-4-11Q2-9 6-13z', berry: 'A M-10-4Q0-9 10-4Q10 6 0 14Q-10 6-10-4z|C M0-5L9-7L4-10L0-14L-4-10L-9-7z|w o-4,0,1.1|w o3,1,1.1|w o0,6,1.1', sprinkle: 'A*3.6 M-9-8L-4-10M5 9L10 6|B*3.6 M4-11L8-7M-10 5L-6 9|C*3.6 M-3 0L3 1M10-2L9 2', syrup: 'C M-3-14H3V-10H-3z|A M-4-10H4L8 0V11Q8 13 6 13H-6Q-8 13-8 11V0z|w M-6 1H6V8H-6z|B M0 2L3 6H-3z', fudge: 'A M-12-5L0-11L12-5V6L0 13L-12 6z|B M-12-5L0-11L12-5L0 1z|w o-4,-5,1.6|w o3,-6,1.6',
    pie: 'B M-13 1H13L9 11H-9z|A M-14 1Q0-16 14 1z|w*2 M-5-3L-3 0M0-6V-1M5-3L3 0', soda: 'B*2.6 M1-6L5-14|A M-9-6H9L6 13H-6z|w M-8 0H8L7 6H-7z', spoon: 'B*3 M-11 12L3-3|A M2-2Q0-10 8-13Q14-13 13-7Q10 0 2-2z|C o8,-8,3', mint: 'w o0,0,12|A M0 0Q-2-10 6-10Q8-4 0 0Q10-2 10 6Q4 8 0 0Q2 10-6 10Q-8 4 0 0Q-10 2-10-6Q-4-8 0 0z', whistle: 'A M-13-8H4V-2Q13-1 12 6Q9 13 2 12Q-5 10-4 0H-13z|B o3,5,3.5', popper: 'A M-13 13L-6-4L4 6z|w*2 M-9 4L-4 9|B*2.6 M2-4L7-12M5 0L13-2|C o0,-10,2|C o12,-9,2|C o10,5,2', icing: 'C M-3-14H3L5-8H-5z|A M-8-8H8L3 9H-3z|B M-3 9H3L0 14z',
  },
  space: {
    chest: 'A M-14-3L-10-12H10L14-3zM-13-1H13V11H-13z|B M-14-3H14V-1H-14zM-13 8H13V11H-13z|w M-10 2H-6V5H-10zM6 2H10V5H6z|C o0,-1,4.6|k*1.6 M0-3.5V1.5M-2.5-1H2.5',
    planet: 'A o0,0,9|B M-8-4Q0-1 8.5-3Q9 0 8.5 2Q0 5-9 1z|C*2.6 M-9 3Q-16 8-12 9Q-4 10 6 3Q15-4 13-7Q12-9 7-6|w o-3,-5,1.8', comet: 'B M14-14Q6 0 4 8L-8-4Q0-6 14-14z|C M9-9Q3 0 2 6L-6-2Q0-4 9-9z|A o-4,4,8|w o-6,2,2.2', rocket: 'A M0-15Q8-7 6 6H-6Q-8-7 0-15z|~B M5-1L11 9L5 7z|C M-3.5 7H3.5L0 15z|w o0,-5,3|k o0,-5,1.7',
    ufo: 'C M-7-2Q-7-12 0-12Q7-12 7-2z|A M-14 2Q-9-4 0-4Q9-4 14 2Q9 8 0 8Q-9 8-14 2z|B o-8,2,1.7|B o0,3.5,1.7|B o8,2,1.7|w o-3,-7,1.6', helmet: 'w o0,-1,12.5|A M-9-2Q-8-9 0-9Q8-9 9-2Q8 6 0 6Q-8 6-9-2z|B M-10 9H10V13H-10z|w M-6-3Q-5-7-1-7Q-4-5-4-1z|~C o12,-1,2.6', satellite: '~A M6-5H15V5H6z|~k M10-5H11V5H10z|B M-5-7H5V8H-5z|C*2 M0-7V-12|C o0,-13,2|w o0,0,2.6',
    asteroid: 'A M-6-12L5-13L12-6L13 4L6 12L-5 12L-13 5L-12-6z|B o-4,-4,3.6|B o5,3,3|B o-5,6,2.2|B o5,-7,1.8', galaxy: 'B*3 M0 0Q8-3 7-9Q0-15-8-9M0 0Q-8 3-7 9Q0 15 8 9|A*3 M0 0Q3 8 10 6Q15 0 11-6M0 0Q-3-8-10-6Q-15 0-11 6|w o0,0,3.6', telescope: 'B*2.4 M0 2L-7 14M0 2L7 14M0 2V13|A M-12 3L8-11L13-4L-8 8z|C M8-13L11-14L16-5L13-3z',
    rover: 'B M-12-1H10V5H-12z|C M-10-8H2L4-2H-10z|B*2.4 M8-1V-9|A o8,-11,3|A o-9,9,4|A o0,9,4|A o9,9,4|w o-9,9,1.4|w o0,9,1.4|w o9,9,1.4', alien: '~B*2 M4-9L8-14|~B o8,-14,2|A M0-11Q12-11 11-1Q9 9 0 13Q-9 9-11-1Q-12-11 0-11z|~k M2 1Q3-5 9-5Q9 2 2 1z|~w o6.5,-3,1|k M-3 7H3V8H-3z', flag: 'B*2.6 M-9 14V-14|A M-8-13H12L8-7L12-1H-8z|w o0,-7,2.6|C o-9,-14,2.4',
    dish: 'B M-2 3H2L6 13H-6z|A M-12-9Q-8 8 10 6z|C*2 M-2-1L7-9|C o8,-10,2.6|w M-9-5Q-6 2 1 4Q-5 4-9-5z', crystal: 'A M0-14L7-6L4 12H-4L-7-6z|B M-13-2L-9-5L-5 12H-10zM13-2L9-5L5 12H10z|w M-1-10L-4-5L-2 6z', tank: 'C M-3-15H3V-11H-3z|A M-7-7Q-7-12 0-12Q7-12 7-7V9Q7 13 0 13Q-7 13-7 9z|B M-7-3H7V4H-7z|w M-5-8H-3V-5H-5z', raygun: 'A M-10-6H6V2H-10z|A M-8 2H-1L-3 12H-9z|B M6-5H9V1H6z|C o12,-2,3|B M-6-11H2V-6H-6z|w M-7-4H3V-3H-7z',
    boot: 'w M-7-13H4V3L12 6Q14 11 12 13H-7z|A M-8 9H13V13H-8z|A M-8-14H5V-9H-8z|B M-7-2H4V1H-7z', station: 'B M-14-2H14V2H-14z|~A M8-10H14V-3H8zM8 3H14V10H8z|C o0,0,6.5|w o0,0,3|B M-1.5-13H1.5V-6H-1.5z', capsule: 'A M-5-12H5L11 6H-11z|B M-12 6H12Q10 12 0 12Q-10 12-12 6z|w o0,-3,3.6|k o0,-3,2.2', robot: 'C*2 M0-9V-13|C o0,-14,2|A M-9-9H9V4H-9z|B M-7 6H7V13H-7z|~w o4,-3,3|~k o4,-3,1.5', crater: 'A M-14 4Q-12-6 0-6Q12-6 14 4Q12 11 0 11Q-12 11-14 4z|B M-9 1Q-7-3 0-3Q7-3 9 1Q7 6 0 6Q-7 6-9 1z|C o-6,-11,2|C o5,-12,2.6',
    badge: 'A M0-14L12-8L9 8L0 14L-9 8L-12-8z|B o0,-1,7|w M0-7L2-3L6-3L3 0L4 4L0 2L-4 4L-3 0L-6-3L-2-3z', glove: 'w M-6 5L-7-4Q-11-7-11-10Q-8-11-5-7V-12Q-3-14-1-12V-13Q1-15 3-13V-11Q6-13 7-10V-3L6 5z|A M-8 4H8V8H-8z|B M-8 8H8V13H-8z', orbit: 'B*2 M-14 0Q-12-7 0-7Q12-7 14 0Q12 7 0 7Q-12 7-14 0zM-7-12Q0-15 5-5Q10 8 7 12Q0 15-5 5Q-10-8-7-12z|A o0,0,4.6|C o12,-3,2.4|C o-6,-11,2.4', spark: 'A M0-14Q2-2 14 0Q2 2 0 14Q-2 2-14 0Q-2-2 0-14z|w o0,0,2.8',
    rod: 'B M-5-14H5V-9H-5zM-5 9H5V14H-5z|A M-4-9H4V9H-4z|w M-2-7H0V7H-2z', hole: 'A*3.4 M-14 2Q-10-6 0-6Q10-6 14 2Q10 8 0 8Q-10 8-14 2|B*2 M-10-6Q0-14 10-6|k o0,0,6.5|w*1.4 M0-7A7 7 0 1 1-.1-7', engine: 'B M-6-13H6V-6H-6z|A M-6-6H6L10 5H-10z|C M-7 5H7L0 15z|w M-3 5H3L0 11z', probe: 'A o0,0,7.5|B*2.2 M-5-6L-13-13M5-6L13-13M-5 6L-12 13M5 6L12 13|w o0,0,3.6|k o0,0,2',
  },
};
Object.assign(COMMON, { hole: PICTURES.space.hole, flame: PICTURES.neon.flame, compass: PICTURES.sea.compass });
const STYLE = {
  ink: { edge: '#f4f4f0', width: 2.4, dark: '#000000' },
  space: { edge: '#080720', width: 2.8, dark: '#141030', gloss: 0, plate: 'orbit', colours: [['#ff8f5a', '#ffd48a', '#7fd8ff'], ['#7f8cff', '#c0c8ff', '#ffb35a'], ['#f2d06a', '#b8863a', '#ff7a9a'], ['#5fd0c0', '#c0fff0', '#ff9a6a'], ['#c77bf0', '#f0ccff', '#ffd76a'], ['#ff7090', '#ffc0cc', '#8ff0d0']] },
  sea: { edge: '#04202c', width: 2.6, dark: '#0a2a38', plate: 'round', colours: [['#ff9a4a', '#ffd9a8', '#4fd6c0'], ['#4fd6f0', '#c8f6ff', '#ffcf5a'], ['#ff7ab8', '#ffd0e6', '#8a7bff'], ['#ffd45a', '#fff0b8', '#ff7d68'], ['#6fe08a', '#c9ffd0', '#ff9a4a'], ['#a48bff', '#dcd0ff', '#4fd6f0']] },
  neon: { tube: 1, dark: '#ffffff', plate: 'cut', colours: [['#3fe8ff', '#ff3fa4', '#ffe23f'], ['#ff3fa4', '#3fe8ff', '#3fff9a'], ['#3fff9a', '#ffe23f', '#ff8a2a'], ['#ffe23f', '#ff8a2a', '#3fe8ff'], ['#b06bff', '#3fe8ff', '#ff3fa4'], ['#ff8a2a', '#ffe23f', '#b06bff']] },
  paper: { edge: '#fff9ec', width: 4.4, dark: '#33261f', plate: 'wavy', colours: [['#d8412f', '#f4b81f', '#6f9460'], ['#5b9a58', '#2f6b45', '#f4b81f'], ['#e58a2c', '#8a5230', '#5b9a58'], ['#8a6cb8', '#f2a3b0', '#5b9a58'], ['#3f86b0', '#1f5478', '#f4b81f'], ['#ea7f9a', '#fbd3a0', '#5b9a58']] },
  library: { edge: '#1a0e0b', width: 2.8, dark: '#24130f', plate: 'notch', colours: [['#b3403a', '#e8c27a', '#7a5130'], ['#4f7a5a', '#e8c27a', '#b3403a'], ['#5a63b8', '#b8c0f0', '#e8c27a'], ['#c7923a', '#7a4a22', '#f3e3bd'], ['#8a55a0', '#dcb8ea', '#e8c27a'], ['#5f8a96', '#c8e2e8', '#c7923a']] },
  candy: { edge: '#4a1636', width: 2.8, dark: '#4a1a10', gloss: 1, plate: 'round', colours: [['#ff6fae', '#ffd76a', '#5fd8ff'], ['#5fd8ff', '#ffffff', '#ff6fae'], ['#ffc94a', '#c57a35', '#ff5a6e'], ['#8ce07a', '#ffe98c', '#ff6fae'], ['#a86bf0', '#ffc2f0', '#ffd76a'], ['#c57a35', '#ffb0cf', '#8ce07a']] },
};
const pathOf = p => { if (p[0] !== 'o') return new Path2D(p); const [x, y, r] = p.slice(1).split(',').map(Number), c = new Path2D(); c.arc(x, y, r, 0, TAU); return c; };
const layersOf = {};
const parsed = (look, name) => layersOf[look + name] ??= (PICTURES[look][name] || COMMON[name]).split('|').map(l => { const cut = l.indexOf(' '), [c, w] = l.slice(0, cut).split('*'); return { twin: c[0] === '~', c: c.replace('~', ''), w: +w || 0, path: pathOf(l.slice(cut + 1)) }; });
function drawPicture(g, look, name, colours, dark = STYLE[look].dark) {
  const s = STYLE[look], ink = { A: colours[0], B: colours[1], C: colours[2], w: '#ffffff', k: dark };
  g.lineCap = g.lineJoin = 'round';
  const each = draw => { for (const l of parsed(look, name)) { draw(l); if (l.twin) { g.save(); g.scale(-1, 1); draw(l); g.restore(); } } };
  const stroke = (l, color, width) => { g.strokeStyle = color; g.lineWidth = width; g.stroke(l.path); };
  if (s.tube) {
    each(l => stroke(l, ink[l.c] + '40', (l.w || 1.4) + 3.5));
    each(l => { if (!l.w) { g.fillStyle = '#0a0718'; g.fill(l.path); } stroke(l, ink[l.c], l.w ? Math.min(l.w, 2.4) : 1.7); });
    return;
  }
  each(l => stroke(l, s.edge, l.w + s.width));
  each(l => { if (l.w) return stroke(l, ink[l.c], l.w); g.fillStyle = ink[l.c]; g.fill(l.path); });
  if (s.gloss) { g.fillStyle = '#ffffff70'; g.beginPath(); g.ellipse(-5, -8, 3.4, 1.8, -.6, 0, TAU); g.fill(); }
}
const EXTRAS = [
  () => {},
  (g, c) => { for (const [x, y, k] of [[11, -11, 1], [-12, 9, .7]]) { g.save(); g.translate(x, y); g.scale(k, k); fill(g, c, 'M0-5Q1-1 5 0Q1 1 0 5Q-1 1-5 0Q-1-1 0-5z'); g.restore(); } },
  (g, c) => { line(g, c, 1.6, 'M-15-9V-15H-9M15-9V-15H9M-15 9V15H-9M15 9V15H9'); },
  (g, c) => { for (const x of [-9, 0, 9]) dot(g, c, x, 16.5, 1.7); },
  (g, c) => { line(g, c, 1.8, 'M-15 0H-18M15 0H18M0-15V-18M-11-11L-13-13M11-11L13-13'); },
];
const PLATES = { orbit: 'M0-28A28 28 0 1 1-.1-28M19.8-22A2.2 2.2 0 1 1 19.7-22', round: 'M0-29A29 29 0 1 1-.1-29', cut: 'M-18-28H28V18L18 28H-28V-18z', wavy: 'M-27-26Q0-30 27-27Q29 0 27 27Q0 29-28 26Q-26 0-27-26z', notch: 'M-20-28H20L28-20V20L20 28H-20L-28 20V-20z' };
function plated(look, { name, colour, extra, paint, tint: own, helps }, tint) {
  const s = STYLE[look], colours = [...s.colours[colour % s.colours.length]], c = document.createElement('canvas'), g = c.getContext('2d');
  if (own) colours[0] = own; else if (paint) colours[0] = s.tube && paint === '#4b4560' ? '#9a8fd0' : paint;
  c.width = c.height = 128; g.scale(2, 2); g.translate(32, 32);
  fill(g, tint + '26', PLATES[s.plate]); line(g, tint, 2, PLATES[s.plate]);
  g.scale(1.3, 1.3);
  if (!helps) EXTRAS[extra % EXTRAS.length](g, colours[1]);
  g.save();
  if (helps) { g.translate(-3, -3); g.scale(.9, .9); }
  if (extra >= EXTRAS.length) g.rotate(.35 * Math.floor(extra / EXTRAS.length));
  drawPicture(g, look, name, colours);
  g.restore();
  if (helps) {
    const spell = dressed.icons['i_' + helps];
    dot(g, tint, 12, 12, 9.4); dot(g, '#14142a', 12, 12, 8.2);
    g.translate(12, 12); g.scale(.46, .46); drawPicture(g, look, spell.name, [spell.tint || s.colours[spell.colour % s.colours.length][0], '#ffffff', '#ffffff']);
  }
  return c;
}
const token = (look, name, size, color, light = '#ffffff') => sprite(size * 2.1, size * 2.1, g => { shine(g, size, color + 'c8'); g.scale(size / 28, size / 28); drawPicture(g, look, name, [color, light, light], '#1a1020'); });

const CHEST_PAINT = { ink: ['#1a1a16', '#8a8a80', '#f4f4f0'], space: ['#8f9ad8', '#4a5296', '#7fd8ff'], sea: ['#a8683a', '#f0c04a', '#ffd0e6'], neon: ['#3fe8ff', '#ffffff', '#ffe23f'], paper: ['#c99a5a', '#8a5a2c', '#f2a3b0'], library: ['#8a4a30', '#e8c27a', '#e8c27a'], candy: ['#ff86bf', '#a86bf0', '#ffd76a'] };
const GRADES = { chest: ['#ffffff'], relic: ['#ff9d3c', 'star'], black: ['#ffd21e', 'crown'] };
const chestArt = (look, grade) => { const [shine2, badge] = GRADES[grade]; return sprite(48, 48, g => { shine(g, 23, shine2 + '80'); g.save(); g.translate(0, badge ? 4 : 0); g.scale(.95, .95); drawPicture(g, look, 'chest', badge ? [CHEST_PAINT[look][0], shine2, shine2] : CHEST_PAINT[look], '#1a1020'); g.restore(); if (badge) { g.translate(0, -13); g.scale(.55, .55); drawPicture(g, look, badge, [shine2, '#ffffff', '#ffffff'], '#1a1020'); } }); };

/* ---------- putting a skin on: names, menu pictures, things lying on the ground ---------- */
let LOOK = 'ink', dressed = {};
const LISTS = { spells: [SPELLS, 'name', 'i_'], passives: [PASSIVES, 0, 'x_'], fusions: [FUSIONS, 0], items: [ITEMS, 1, 'x_'] };
const SHAPES = Object.entries(FORKS).flatMap(([id, groups]) => groups.flatMap(g => Object.entries(g).map(([b, row]) => [id, b, row])));
const PLAIN = [...Object.values(LISTS), [ULTS, 0], [SETS, 0], [CLASSES, 0], [Object.fromEntries(SHAPES.map(([id, b, row]) => [id + b, row])), 0]].flatMap(([table, at]) => Object.values(table).map(row => [row, at, row[at]]));
const INK_RUNES = { ward: 'Ward', frenzy: 'Frenzy', greed: 'Greed', cleanse: 'Cleanse', curse: 'Curse', fruit: 'Healing fruit' };
const TOKENS = { mana1: ['mana', 8.5, '#3f9dff'], mana4: ['mana', 11, '#ffb020'], mana15: ['mana', 15, '#e9dcff'], life: ['life', 16, '#ff2a4a'], ward: ['ward', 19, '#8fe6ff'], frenzy: ['frenzy', 19, '#ff9a2e'], greed: ['greed', 19, '#ffd21e'], cleanse: ['cleanse', 19, '#f4f4ff'], curse: ['curse', 19, '#e040ff'], fruit: ['fruit', 18, '#3ddc3a'],
  cell1: ['cell', 11, '#1fe0b0'], cell5: ['cell', 14, '#1fe0b0'], cell25: ['cell', 19, '#1fe0b0'], chest: ['chest', 21, '#e8d9b0'], black: ['black', 22, '#b06bff'], relic: ['relic', 21, '#ff4a3a'], shop: ['shop', 26, '#ffd21e'] };
for (const grade in GRADES) ART[grade] = chestArt('ink', grade);
const greenEdge = (key, img) => edged(img, FRIEND, /^(mana|cell1)/.test(key) ? .9 : 1.5);
const INK_TOKENS = Object.fromEntries(Object.keys(TOKENS).map(key => [key, greenEdge(key, ART[key])]));
const HUE_WORDS = [[/\b(red|ruby|cherry|chilli|fire|burning|burnt|hot|heart|jam|dragon|boiling|lava|flame|heat)\b/i, '#ea4a3f'], [/\b(blue|frozen|frosted|ice|icicle|cold|polar|snow|winter|cooling)\b/i, '#5fb8ff'], [/\b(green|kelp|toxic|evergreen|moss|mossy|oak|sour)\b/i, '#6cc95a'], [/\b(black|dark|midnight|night)\b/i, '#4b4560'],
  [/\b(gold|golden|sun|amber|honey|dawn|brass|lucky)\b/i, '#ffc93a'], [/\b(silver|clear|glass|steel|iron|white|crystal)\b/i, '#cfdbe6'], [/\b(copper|ginger|cookie|pretzel|wood|clay|leather|gingerbread|carrot|pumpkin)\b/i, '#d98a45']];
const entries = text => text.split(/[\n,]/).map(t => { const [name, picture] = t.trim().split(':'); return [name, picture || name.split(' ').at(-1).toLowerCase()]; });
function outfit(look) {
  const s = SKINS[look];
  if (!s || s.icons) return s;
  s.icons = {}; s.names = {};
  for (const [list, [table, , prefix]] of Object.entries(LISTS)) {
    const used = {}, rows = entries(s[list]);
    s.names[list] = rows.map(r => r[0]);
    if (prefix) Object.keys(table).forEach((id, i) => {
      const picture = rows[i][1], n = used[picture] = (used[picture] ?? -1) + 1;
      s.icons[prefix + id] = { name: picture, paint: HUE_WORDS.find(([word]) => word.test(rows[i][0]))?.[1], colour: picture.length + picture.charCodeAt(0) + n, extra: list === 'items' ? n : 0, tint: list === 'spells' && AIR[look].tint[id], helps: list === 'items' && spellsIn(ITEMS[id][2]).length === 1 && spellsIn(ITEMS[id][2])[0] };
    });
  }
  const known = new Map(Object.keys(ITEMS).map(id => [ART['x_' + id], s.icons['x_' + id]]));
  for (const key in ART) if (key.startsWith('x_')) s.icons[key] ??= known.get(ART[key]);
  const things = Object.fromEntries(entries(s.pickups).map((e, i) => [PICKUPS[i], e]));
  s.runes = Object.fromEntries(Object.keys(INK_RUNES).map(k => [k, things[k][0]]));
  s.tokens = Object.fromEntries(Object.entries(TOKENS).map(([key, [kind, size, color]]) => [key, greenEdge(key, kind in GRADES ? chestArt(look, kind) : token(look, things[kind][1], size, color))]));
  return s;
}
const shapeNames = Object.fromEntries(Object.entries(PLAIN_SHAPES).flatMap(([id, list]) => list.split(', ').map(p => { const [b, name] = p.split('='); return [id + b, name]; })));
function wearSkin(look, original) {
  LOOK = look; dressed = outfit(look) || {};
  for (const [row, at, name] of PLAIN) row[at] = name;
  if (typeof useNames === 'function') useNames(look === 'ink' && original);
  for (const key in TOKENS) ART[key] = dressed.tokens?.[key] || INK_TOKENS[key];
  if (!dressed.names) return;
  for (const [list, [table, at]] of Object.entries(LISTS)) Object.values(table).forEach((row, i) => { row[at] = dressed.names[list][i]; });
  for (const [id, b, row] of SHAPES) row[0] = shapeNames[id + b];
  for (const id in CLASSES) if (CLASSES[id][1][0] === 'i' && id !== 'bishop') CLASSES[id][0] = `${SPELLS[CLASSES[id][1].slice(2)].name.replace(/ies$/, 'y').replace(/([^s])s$/, '$1')} ${SKINS[look].trade}`;
  for (const f in ULTS) ULTS[f][0] = `Grand ${FUSIONS[f][0].replace(/^The |^A /, '').toLowerCase()}`;
  for (const id in SPELLS) if (SETS['m_' + id]) SETS['m_' + id][0] = `${SPELLS[id].name} mastery`;
}
const skinPicture = (key, tint) => key in TOKENS ? dressed.tokens?.[key] : dressed.icons?.[key] && plated(LOOK, dressed.icons[key], tint);
const runeName = key => (dressed.runes || INK_RUNES)[key];
const SAID = [['life orbs', 'orbs'], ['life orb', 'orb'], ['merchant', 'merchant'], ['cells', 'cells'], ['cell', 'cell'], ['mana', 'mana']].map(([plain, key]) => [new RegExp(`\\b${plain}\\b`, 'gi'), key]);
const dress = text => dressed.words && typeof text === 'string' ? SAID.reduce((t, [find, key]) => t.replace(find, was => { const w = dressed.words[key] || dressed.words.orbs.replace(/ies$/, 'y').replace(/s$/, ''); return was[0] === was[0].toUpperCase() ? w[0].toUpperCase() + w.slice(1) : w; }), text) : text;
