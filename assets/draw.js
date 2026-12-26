/* Animated ink registered to the original 768 by 512 drawing panels. */
(()=>{
const traced=(d,delay=0,width=5,color='#22252a')=>'<path class="trace" pathLength="1" style="--wait:'+delay+'s" stroke-width="'+width+'" stroke="'+color+'" d="'+d+'"/>';
const wave=(d,i)=>'<path class="wave" stroke-width="6" style="--wait:'+(i*.16)+'s" d="'+d+'"/>';
const plane=(x,y,angle,size,delay)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+size+')"><g style="--wait:'+delay+'s" class="send"><path stroke-width="2.5" d="M0 -16 72 0 0 16 10 3Z M10 3 72 0 19 8 0 16M18 8 10 13M23 7 16 12M27 6 20 10M5 -13 50 -5" fill="#fff"/></g></g>';
const drawings=[
 ()=>'<path fill="white" stroke="none" d="M623 40h99v62h-68l-30-26ZM606 168h91v55h-70l-16-22ZM656 260h49v43h-46Z"/>'+
 plane(644,87,-28,1.03,0)+plane(620,198,-13,.96,.31)+plane(668,287,-32,.54,.69)+
 wave('M518 121q5 15 4 28',0)+wave('M532 111q10 16 8 29',1)+wave('M550 100q7 10 8 25',2),
 ()=>'<clipPath id="lens"><ellipse cx="385" cy="204" rx="113" ry="88" transform="rotate(-22 385 204)"/></clipPath><g clip-path="url(#lens)"><path class="glint" stroke="#fff" opacity=".81" stroke-width="27" d="M161 67 32 338m171-271L74 338"/></g>'+
 traced('M303 243 431 217',.12,4)+traced('M356 270 437 254',.3,3)+traced('M544 147l12 10 25-31',.6,5)+traced('M540 203l12 9 24-28',.9,5),
 ()=>'<g class="scanner"><path d="M371 253 451 253 539 422 253 422Z" fill="#3e4656" opacity=".12" stroke="none"/><path d="M248 416Q398 412 537 418 M267 422 531 421" stroke-width="4"/></g>'+
 traced('M361 358 375 372 404 340',1.15,6)+traced('M485 238 514 227M492 250 518 249M484 259 502 269',.24,4),
 ()=>'<g stroke-width="4">'+[[191,331],[257,313],[295,278],[331,305],[375,293]].map(([x,y],i)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="12" ry="6" class="key" style="--wait:'+i*.29+'s" fill="#26262a"/>').join('')+'</g>'+
 [0,1,2,3].map(i=>traced('M'+(366-i*10)+' '+(72+i*21)+'l16 1m7 0 35 3m13 2 17 1',i*.34,3.6)).join('')+
 wave('M664 200q20 9 23 27',0)+wave('M675 184q27 15 28 40',1),
 ()=>'<path fill="white" stroke="none" d="M455 20H545V141H453Z"/>'+
 wave('M458 55Q490 85 461 121',0)+wave('M475 40Q524 81 485 130',1)+wave('M504 29Q556 87 509 138',2)+
 '<path class="dial" transform-origin="349 316" stroke-width="5" d="M286 301Q308 241 383 284"/>'+traced('M41 186q-25-25-8-53M27 201q-31-36-12-77',.1,4),
 ()=>'<g class="signal" fill="#393a3d" stroke-width="3"><circle cx="145" cy="137" r="19"/><circle cx="686" cy="138" r="20"/></g>'+
 [147,686].map(x=>traced('M'+(x-38)+' 94l-14-18m46 9 0-25m39 37 18-20',.24,4)).join('')+
 traced('M204 403l-24 9m39 3-56 16m70-6-33 11',.64,4)+
 '<path d="M534 47q-13-24 17-34m-40 49q-17-25 12-39" class="exhaust" stroke-width="3"/>',
 ()=>'<g transform="translate(438 69)"><path d="M0 0V-40" stroke-width="3" class="second"/></g>'+
 traced('M327 175q36-37 62 0-19 33-62 0Zm28-11a12 12 0 1 0 1 0M399 175h40l-9-8m9 8-9 9',.08,4,'white')+
 traced('M453 145h77v57h-77ZM465 158l16 16-16 14m21-2h25M540 174h37l-8-8m8 8-8 9',.79,4,'white')+traced('M589 173l10 14 24-31',1.44,5,'white'),
 ()=>'<path d="M177 273 197 255 204 260 237 230 247 241 279 215 296 239 318 226 330 238 377 192 398 213 421 190 427 195 450 173 465 187 492 156 517 190 575 128 591 145 650 79" class="coverline" pathLength="1" stroke-width="12" stroke="#fff"/>'+
 traced('M176 272 197 255 204 260 237 230 247 241 279 215 296 239 318 226 330 238 377 192 398 213 421 190 427 195 450 173 465 187 492 156 517 190 575 128 591 145 650 79',0,5)+
 traced('M660 63l11-18m-32 14 1-23m29 47 23-6',1.5,4)
];
for(const box of document.querySelectorAll('.illustration')){
 const number=Number(box.className.match(/panel(\d)/)[1])+(box.firstElementChild.getAttribute('src').includes('more.webp')?4:0);
 box.insertAdjacentHTML('beforeend','<svg class="drawing art'+number+'" viewBox="0 0 768 512" stroke="#202226" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+drawings[number]()+'</svg>')
}
})();
