/**
 * Kygo Health - Combined Custom Elements Bundle
 * All 11 elements in one file for faster loading
 * Host on GitHub + jsDelivr CDN
 */

/** Injects accessible text into light DOM so crawlers and AI tools can read component content */
function __seo(el, text) {
  if (el.querySelector('[data-seo]')) return;
  const d = document.createElement('div');
  d.setAttribute('data-seo', '');
  d.style.cssText = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';
  d.textContent = text;
  el.appendChild(d);
}

/** Consistent scroll-in reveal: adds `.reveal` to each element the first time it
 *  enters the viewport, then stops observing it. Sections gate their entrance
 *  animations on `.reveal` so every section fades/slides up the same way as it
 *  scrolls into view. Returns the observer so callers can disconnect it. */
function __revealOnScroll(els) {
  const list = (Array.isArray(els) ? els : [els]).filter(Boolean);
  if (!list.length) return null;
  if (!('IntersectionObserver' in window)) {
    list.forEach(el => el.classList.add('reveal'));
    return null;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  list.forEach(el => io.observe(el));
  return io;
}

/** Loads the shared <kygo-cta> element on demand. The homepage sections render
 *  it inside their shadow roots, and Wix embeds this bundle on its own, so the
 *  element definition has to come along rather than be assumed present. */
function __ensureKygoCta() {
  if (customElements.get('kygo-cta')) return;
  if (document.querySelector('script[data-kygo-cta-loader]')) return;
  const s = document.createElement('script');
  s.src = 'https://kygo-health.github.io/kygo-elements/kygo-cta.js';
  s.setAttribute('data-kygo-cta-loader', '');
  s.async = true;
  document.head.appendChild(s);
}

/* ========================================
   1. KYGO HERO SECTION
   Tag: kygo-hero-section
======================================== */
/* The app's Welcome phone demo, driven by the same clock and beats as
   welcomeDemo/timeline.js. Icons are the app's Ionicons and Material Community
   Icons glyphs, one copy each. */
var WD_ICONS={"i-chevron-back":"M322 89Q322 89 322 89Q329 87 337.0 90.5Q345 94 349 101Q355 112 349 123Q348 126 283 191Q283 191 218 256L283 321Q348 386 349 389Q353 396 351 404Q350 413 342.5 419.0Q335 425 326 424Q319 423 309.0 414.0Q299 405 239 345Q178 284 169.0 274.0Q160 264 160.0 256.0Q160 248 168.5 238.5Q177 229 237 169Q309 96 313.5 93.0Q318 90 322 89Z","i-phone-portrait-outline":"M165 1Q170 0 255.5 0.0Q341 0 346 1Q364 4 377.5 15.5Q391 27 397 44L400 52V256V460L397 468Q394 476 391 481Q379 500 360 508Q351 511 338.5 511.5Q326 512 256.0 512.0Q186 512 173.5 511.5Q161 511 152 508Q133 500 121 481Q115 470 113 458Q112 452 112.0 256.0Q112 60 113 54Q116 34 131.0 19.0Q146 4 165 1ZM194 34Q194 34 194 34Q194 32 182 33Q166 33 159 37Q151 42 147 51Q147 51 145 56V256V456L147 461Q154 477 172 480Q177 480 256.0 480.0Q335 480 340 480Q357 477 365 462Q365 462 367 456V256V56L365 50Q360 40 349 35Q345 33 331.5 32.5Q318 32 318 34Q318 42 305 51Q297 56 256 56Q217 56 210 53Q205 50 199.5 43.5Q194 37 194 34Z","i-chatbubble-ellipses-outline":"M228 34Q238 33 259.5 33.0Q281 33 290 34Q345 43 387 74Q448 117 470.0 187.0Q492 257 466 328Q452 367 423.5 399.0Q395 431 358 449Q319 469 274.0 472.0Q229 475 174 455Q165 452 161.5 452.0Q158 452 121.0 465.5Q84 479 81 480Q73 481 65 477Q53 471 51 457Q51 452 61 414L72 377L65 366Q36 318 33 264Q31 236 36 210Q43 175 59 146Q86 99 130.0 70.0Q174 41 228 34ZM283 66Q260 63 241 65Q215 67 192 75Q131 96 95.5 148.5Q60 201 65 264Q68 310 92 349Q101 364 103 373Q104 379 94 415Q92 423 90.5 429.5Q89 436 88.0 440.0Q87 444 87 444Q87 444 117.5 433.0Q148 422 154 421Q165 419 187 426Q204 432 212 434Q268 448 320 430Q370 414 404.0 373.0Q438 332 446 280Q453 229 434.0 182.0Q415 135 374 104Q334 73 283 66ZM148 226Q153 224 161.0 224.5Q169 225 174 228Q184 233 189 243Q191 248 191.0 256.0Q191 264 189 269Q182 284 165 288Q155 289 145.0 284.0Q135 279 131 269Q129 264 129 256Q129 244 135 236Q140 230 148 226ZM245 226Q258 221 270 227Q285 234 287.5 250.5Q290 267 278 278Q265 292 246.5 286.0Q228 280 224 261Q223 250 229.0 240.0Q235 230 245 226ZM340 226Q340 226 340 226Q345 224 353.0 224.5Q361 225 366 228Q376 233 381 243Q383 248 383.0 256.0Q383 264 381 269Q374 284 357 288Q347 289 337.0 284.0Q327 279 323 269Q321 264 321 256Q321 244 327 236Q332 230 340 226Z","i-settings-outline":"M202 29 207 26 257 27H307L311 29Q321 34 324 43Q325 46 328.5 69.5Q332 93 332 96Q332 96 339.5 100.5Q347 105 351 107L356 110L380 101Q404 91 411 91Q422 91 429 98Q431 101 453.0 138.0Q475 175 478 181Q484 194 474 207Q473 210 452 226L432 242V256V270L451 285Q470 300 474 304Q483 315 479 329Q477 332 455.5 369.5Q434 407 431 411Q426 418 417 420Q408 423 379 411Q357 402 356.0 402.0Q355 402 348.5 406.0Q342 410 337.0 412.5Q332 415 332.0 415.0Q332 415 328.5 440.0Q325 465 324 469Q320 478 310 483L304 486H256H208L202 483Q191 478 188 469Q187 466 183.5 442.5Q180 419 180 416Q180 416 176.5 414.0Q173 412 164 407L156 402L132 411Q108 421 101 421Q90 421 83 414Q80 411 58.0 373.5Q36 336 34 331Q28 317 37 305Q40 302 60 286L80 270V256V242L61 227Q36 208 34 200Q31 191 33 183Q35 180 57 141Q75 109 80.5 102.0Q86 95 92 93Q99 90 105.0 91.5Q111 93 131 101Q155 110 156.0 110.0Q157 110 161.5 107.0Q166 104 173.0 100.5Q180 97 180.0 97.0Q180 97 183.5 72.0Q187 47 188 43Q192 34 202 29ZM294 59Q294 58 256.0 58.0Q218 58 218.0 59.0Q218 60 214 83Q210 112 203 119Q198 123 192.0 126.5Q186 130 179 134Q167 142 158 142Q150 143 124 132Q105 125 104.0 125.0Q103 125 86.0 155.0Q69 185 67 187L66 190L83 204Q101 218 102.0 219.0Q103 220 106 224Q112 231 112 256Q112 278 108.5 284.5Q105 291 85 306Q68 320 67.0 321.0Q66 322 84.5 355.0Q103 388 103.5 388.0Q104 388 125 380Q153 369 162 370Q168 371 179 378Q185 382 191.5 385.5Q198 389 202 393Q208 398 209.5 404.0Q211 410 214 429Q218 452 218.0 453.0Q218 454 256 454H294L295 447Q301 407 303 402Q308 392 321 385Q329 381 336 376Q351 367 363 370Q367 371 387.0 379.0Q407 387 408.0 387.0Q409 387 426.0 357.0Q443 327 445 325L446 322L425 305Q404 289 403 287Q398 282 399 271Q400 263 400 250Q400 233 403.5 226.5Q407 220 426 206Q444 192 445.0 191.0Q446 190 427.5 157.0Q409 124 408.5 124.0Q408 124 387.0 132.5Q366 141 361 142Q349 144 333 134Q326 129 320 126Q305 119 301 105Q301 103 297.5 81.5Q294 60 294 59ZM247 177Q260 175 273 178Q295 183 312.0 199.5Q329 216 334 239Q336 246 336.0 257.0Q336 268 334 273Q329 295 314.0 311.0Q299 327 277 333Q233 346 200 312Q184 297 179 276Q176 268 176 256Q176 240 182 226Q193 198 222 184Q234 178 247 177ZM271 211Q271 211 271 211Q257 206 244 210Q224 215 214.0 233.5Q204 252 211 272Q220 297 245.5 302.5Q271 308 289 290Q300 279 303 265Q306 248 297.0 232.0Q288 216 271 211Z","i-flame":"M201 34Q212 28 242 38Q286 52 326 93Q396 162 412 267Q420 317 413 351Q401 410 353 447Q296 491 225 477Q172 466 136.5 425.5Q101 385 97 332Q94 305 104 276Q113 249 145 199Q158 179 165 168Q203 106 194 58Q191 46 193.5 41.0Q196 36 201 34ZM251 268Q251 268 251 268Q245 264 241 268Q239 270 236.0 279.0Q233 288 225 306Q208 343 208 368Q208 403 225 419Q237 432 256 432Q291 432 301 394Q303 385 303.0 370.0Q303 355 301 346Q295 322 280 299Q265 277 251 268Z","i-mic-outline":"M247 49Q286 45 312 70Q331 89 335 116Q336 125 336.0 183.5Q336 242 335 251Q331 275 315.5 292.5Q300 310 277 317Q269 319 256 319Q238 319 222 312Q210 306 200 296Q184 281 178 257Q176 250 176.0 187.5Q176 125 177 118Q180 90 200.0 70.5Q220 51 247 49ZM268 82Q249 77 234 86Q220 92 214 105Q210 113 209.0 122.5Q208 132 208 183Q208 245 210 251Q212 262 221.5 272.0Q231 282 242 286Q255 290 268 286Q281 283 290.5 273.0Q300 263 302 251Q304 245 304.0 183.5Q304 122 302 116Q300 104 290.0 94.0Q280 84 268 82ZM122 194Q122 194 122 194Q136 187 143 202Q144 205 144 227Q144 267 157 291Q170 317 194.0 333.0Q218 349 247 351Q281 354 310.5 337.5Q340 321 356 291Q368 267 368 227Q368 205 369 202Q372 196 378 193Q385 191 391.0 194.0Q397 197 399 204Q400 207 400.0 230.5Q400 254 399 261Q393 295 373 323Q356 348 331.0 363.0Q306 378 280 382Q277 382 275 383Q275 383 272 383V408V432H296Q320 432 324 433Q333 435 335.5 444.0Q338 453 331 459Q328 462 324.5 463.0Q321 464 256.0 464.0Q191 464 187.5 463.0Q184 462 181 459Q174 453 176.5 444.0Q179 435 188 433Q192 432 216 432Q216 432 240 432V408V383H237Q235 382 232 382Q188 375 154.5 341.5Q121 308 113 261Q112 254 112.0 230.5Q112 207 113 204Q115 197 122 194Z","i-camera-outline":"M202 81Q204 80 258.0 80.5Q312 81 316 82Q327 86 334 94Q337 97 350.5 119.0Q364 141 368.0 142.5Q372 144 405.0 144.0Q438 144 444 146Q469 151 478 177L480 184V288V392L478 399Q474 410 464 419Q455 428 444 431Q438 432 256.0 432.0Q74 432 68 431Q43 424 34 399L32 392V288V184L34 177Q39 163 51.5 153.5Q64 144 79 144H83L84 138Q85 129 89 124Q94 120 112 120Q128 120 131 122Q140 126 140 139Q140 143 140.0 143.5Q140 144 142 144Q146 142 161 119Q175 97 178 94Q186 84 202 81ZM257 112Q205 112 202 115Q201 116 188 137Q172 162 165 167Q157 173 150.5 174.0Q144 175 113 176Q83 176 77.5 176.5Q72 177 68.5 181.0Q65 185 64.5 196.5Q64 208 64 288Q64 387 65 390Q68 396 74 399Q77 400 256.0 400.0Q435 400 438 399Q444 396 447 390Q448 387 448 288Q448 208 447.5 196.5Q447 185 443.5 181.0Q440 177 435.0 176.5Q430 176 400 176L363 175L358 173Q348 169 341 162Q337 158 323.5 136.5Q310 115 307.5 113.5Q305 112 257 112ZM247 177Q275 174 298 186Q312 193 324 204Q351 232 351.5 271.0Q352 310 325 338Q297 368 256 368Q214 368 185.5 337.0Q157 306 161 264Q162 250 167 237Q176 212 198.0 195.5Q220 179 247 177ZM269 210Q269 210 269 210Q248 205 229 214Q195 231 192.5 268.0Q190 305 222 326Q228 330 236.0 333.0Q244 336 256.0 336.0Q268 336 276 333Q299 325 311 304Q321 287 319.5 267.0Q318 247 306 232Q291 214 269 210Z","i-moon-outline":"M164 36Q176 30 183 34Q188 37 191 42Q193 48 188 60Q179 87 177 121Q174 177 197 224Q227 285 287 315Q310 326 332 331Q395 345 451 324Q464 319 469.0 321.0Q474 323 477.5 328.0Q481 333 480 338Q478 346 467 365Q428 432 356 462Q312 480 264 480Q221 480 182 465Q136 448 100 412Q71 383 55 348Q32 300 32 248Q32 200 50 156Q66 117 96.5 85.0Q127 53 164 36ZM147 91Q147 91 147 91Q149 83 148.5 82.5Q148 82 141 87Q93 124 74 184Q59 229 66 276Q76 345 126.5 393.0Q177 441 246 447Q279 450 312 442Q369 429 411 387Q432 366 430 364Q429 363 421 365Q386 370 353 367Q295 361 246.0 328.0Q197 295 170 243Q149 203 145 159Q142 126 147 91Z","i-chevron-forward":"M179 89Q179 89 179 89Q187 87 195 91Q198 92 273 167Q335 228 343.5 238.0Q352 248 352.0 256.0Q352 264 343.5 274.0Q335 284 273 345Q213 405 203.0 414.0Q193 423 186 424Q177 425 169.5 419.0Q162 413 161 404Q159 396 163 389Q164 386 229 321Q229 321 294 256L229 191Q164 126 163 123Q159 116 161 108Q163 92 179 89Z","i-refresh":"M254 42Q254 42 254 42Q258 41 264 44Q266 45 308.5 87.5Q351 130 351.5 134.0Q352 138 352.0 139.0Q352 140 351.5 142.5Q351 145 308.0 188.0Q265 231 262 233Q256 235 250 233Q240 229 240 218Q240 213 245.0 207.0Q250 201 271 180Q280 171 286.0 165.0Q292 159 295.0 155.5Q298 152 298 152Q297 151 273 150Q239 150 221 155Q185 164 157.5 190.0Q130 216 119 251Q105 296 119 338Q134 383 171.5 410.5Q209 438 256 438Q303 438 341.0 410.0Q379 382 393 337Q398 321 399 302Q400 290 402.0 286.0Q404 282 410 279Q416 277 422 279Q432 284 432 298Q432 322 423 349Q410 388 380.5 417.5Q351 447 312 461Q256 479 200 461Q152 445 120.0 406.0Q88 367 81 317Q79 295 81 274Q87 229 112.5 192.5Q138 156 179 136Q204 124 231 120Q240 118 263.0 118.0Q286 118 290 119Q290 119 295 120L268 93Q247 72 243.5 67.0Q240 62 240 57Q240 53 243.5 48.5Q247 44 251 43Q253 43 254 42Z","i-time-outline":"M241 49Q256 48 269 49Q351 54 407 113Q452 161 462 228Q464 238 464.0 256.0Q464 274 462 284Q454 339 421 382Q405 405 382 421Q339 454 284 462Q274 464 256.0 464.0Q238 464 228 462Q173 454 130 421Q107 405 91 382Q58 339 50 284Q48 274 48.0 256.0Q48 238 50 228Q58 174 91 130Q107 108 130 91Q181 53 241 49ZM284 82Q278 81 261.5 80.5Q245 80 240 81Q212 84 193 92Q149 109 119.5 145.0Q90 181 82 229Q81 238 81.0 256.0Q81 274 82 283Q89 326 114.0 360.0Q139 394 178 414Q214 432 256.0 432.0Q298 432 334 414Q372 394 397.0 360.5Q422 327 430 284Q431 275 431.0 256.5Q431 238 430 229Q420 169 378 129Q338 92 284 82ZM252 113Q252 113 252 113Q258 111 263.5 114.0Q269 117 271 124Q272 127 272 191Q272 191 272 256H314Q355 256 359 258Q372 264 367 278Q364 286 355 288Q350 288 301 288Q301 288 252 288L248 286Q244 283 242 280Q242 280 240 277V202Q240 127 241 124Q243 115 252 113Z","i-bookmark-outline":"M145 34Q151 32 255.5 32.0Q360 32 366 34Q382 37 395.0 48.5Q408 60 412 75Q415 82 415.5 90.5Q416 99 416.0 283.5Q416 468 415 470Q412 476 407 478Q400 482 393 478Q390 477 323 417L256 357L189 417Q122 477 119 478Q112 482 105 478Q100 476 97 470Q96 468 96.0 283.5Q96 99 96.5 90.5Q97 82 100 75Q104 60 117.0 48.5Q130 37 145 34ZM365 67Q365 67 365 67L360 64H258Q157 64 153 65Q138 68 131 83Q131 83 128 88V258V428L187 376Q246 323 249.5 321.5Q253 320 256.0 320.0Q259 320 262.5 321.5Q266 323 325 376Q325 376 384 428V258V88L381 83Q376 72 365 67Z","i-chevron-down":"M102 162Q102 162 102 162Q113 157 123 163Q127 165 191 229Q191 229 256 294L321 229Q385 165 389 163Q398 157 409 162Q426 169 424 186Q423 193 414.0 203.0Q405 213 345 273Q284 335 274.0 343.5Q264 352 256.0 352.0Q248 352 238.0 343.5Q228 335 167 273Q107 213 98.0 203.0Q89 193 88 186Q86 170 102 162Z","i-remove":"M108 240Q108 240 108 240Q111 240 257 240Q257 240 404 240L408 242Q416 247 416.0 256.0Q416 265 408 270Q408 270 405 272H256H107L104 270Q91 262 98 248Q101 242 108 240Z","i-add":"M248 99Q248 99 248 99Q253 95 259.5 96.5Q266 98 270 104Q270 104 272 107V173V240H338H404L408 242Q416 247 416.0 256.0Q416 265 408 270Q408 270 405 272H339H272V339V405L270 408Q265 416 256.0 416.0Q247 416 242 408Q242 408 240 405V339V272H173H107L104 270Q96 265 96.0 256.0Q96 247 103 243Q103 243 107 240H173H240V173V107L242 104Q244 101 248 99Z","i-close":"M136 121Q136 121 136 121Q145 118 154 122Q157 124 207 173Q207 173 256 222L306 173Q347 131 354.0 125.5Q361 120 369 120Q375 121 378 122Q387 127 390 135Q394 145 390 154Q388 157 339 207Q339 207 290 256L339 305Q379 345 385.5 352.5Q392 360 392 367Q392 378 385.0 385.0Q378 392 367 392Q360 392 352.5 385.5Q345 379 305 339Q305 339 256 290L207 339Q167 379 159.5 385.5Q152 392 145 392Q134 392 127.0 385.0Q120 378 120 367Q120 360 126.5 352.5Q133 345 173 305Q173 305 222 256L173 207Q133 166 126.5 159.0Q120 152 120 144Q120 127 136 121Z","i-arrow-up":"M249 77Q249 77 249 77Q258 74 267 79Q271 81 345.5 156.0Q420 231 422.0 236.0Q424 241 424 244Q424 252 418 259Q408 272 392 267Q388 265 334.5 212.0Q281 159 280.5 159.0Q280 159 280 289Q280 289 279 419L277 423Q273 431 264 434Q256 437 248 434Q239 431 235 423Q235 423 233 419L232 288V157L178 211Q124 265 120 267Q104 272 94 259Q88 252 88 244Q88 241 89.5 236.0Q91 231 165.5 156.5Q240 82 243.0 80.0Q246 78 249 77Z","i-nutrition-outline":"M333 18Q344 15 348 17Q350 18 351.0 21.0Q352 24 351 32Q345 61 324 83Q304 103 274 110Q262 113 258 109Q255 106 258 93Q264 65 284.5 44.5Q305 24 333 18ZM156 112Q167 111 183 113Q192 114 213 120Q245 128 256.0 128.0Q267 128 298 120Q320 114 330 113Q374 107 408 131Q429 146 442 173Q460 209 463 269Q465 305 457 339Q446 387 419.5 429.5Q393 472 365 488Q352 495 338 496Q309 497 278 480Q264 472 256.0 472.0Q248 472 234 480Q203 497 174 496Q160 495 147 488Q119 472 92.5 429.5Q66 387 55 339Q47 305 48 270Q52 199 78 160Q105 119 156 112ZM170 145Q154 144 143 148Q128 153 116 165Q105 176 97 191Q80 228 80 285Q80 336 108 391Q122 419 139.0 439.0Q156 459 170 463Q175 464 184 464Q200 462 218 452Q230 446 237.0 443.5Q244 441 256.0 441.0Q268 441 275.0 443.5Q282 446 294 452Q312 462 328 464Q337 464 342 463Q356 459 373.0 439.0Q390 419 404 391Q426 346 431 303Q434 279 430 246Q421 170 378 151Q364 145 344 145H330L306 151Q272 160 256 160Q240 160 214 153Q200 149 191.0 147.0Q182 145 170 145ZM210 258Q216 255 222 258Q232 263 237 282Q239 289 239.5 303.5Q240 318 238 325Q234 339 227.0 346.0Q220 353 213 351Q201 348 194 325Q192 318 192.5 304.0Q193 290 194 283Q200 262 210 258ZM290 258Q290 258 290 258Q304 250 313 271Q319 284 319 304Q320 318 318 325Q311 348 299.0 351.5Q287 355 279 337Q273 324 273 304Q273 289 275 282Q280 263 290 258Z","i-arrow-up-outline":"M249 77Q249 77 249 77Q258 74 267 79Q271 81 345.5 156.0Q420 231 422.0 236.0Q424 241 424 244Q424 252 418 259Q408 272 392 267Q388 265 334.5 212.0Q281 159 280.5 159.0Q280 159 280 289Q280 289 279 419L277 423Q273 431 264 434Q256 437 248 434Q239 431 235 423Q235 423 233 419L232 288V157L178 211Q124 265 120 267Q104 272 94 259Q88 252 88 244Q88 241 89.5 236.0Q91 231 165.5 156.5Q240 82 243.0 80.0Q246 78 249 77Z","i-backspace-outline":"M144 98Q150 96 280.0 96.0Q410 96 415 98Q437 103 446 126L448 132V256V380L446 386Q438 407 416 414L410 416H280H150L144 414Q131 410 124 402Q122 399 78.0 332.5Q34 266 32 263Q31 260 31.0 256.0Q31 252 32.0 249.5Q33 247 78 179Q113 127 121.0 116.0Q129 105 136 101Q140 99 144 98ZM107 193 66 256 107 319Q149 381 151.5 382.5Q154 384 280.0 384.0Q406 384 409.0 382.5Q412 381 414 378L416 375V256V137L414 134Q412 131 409.0 129.5Q406 128 280.0 128.0Q154 128 151.5 129.5Q149 131 107 193ZM201 178Q201 178 201 178Q207 175 214 178Q216 179 244 207Q244 207 272 235L299 207Q326 180 330 178Q339 174 346 180Q349 182 351 185Q355 192 351 200Q349 203 322 230Q322 230 294 257L322 285Q350 313 351 315Q354 321 352 328Q348 338 337 338Q332 338 327.0 334.0Q322 330 300 308Q300 308 272 280L243 308Q215 337 211 338Q201 340 195.0 333.5Q189 327 191 317Q192 314 221 286Q221 286 249 257L221 230Q194 202 192.5 199.5Q191 197 191.0 192.5Q191 188 192 186Q195 180 201 178Z","m-barcode-scan":"M85 128H128V384H85ZM149 128H171V384H149ZM192 128H256V384H192ZM277 128H299V384H277ZM341 128H384V384H341ZM405 128H427V384H405ZM43 85V171H0V85Q0 68 12.5 55.5Q25 43 43 43H128V85ZM469 43Q487 43 499.5 55.5Q512 68 512 85V171H469V85H384V43ZM43 341V427H128V469H43Q25 469 12.5 456.5Q0 444 0 427V341ZM469 427V341H512V427Q512 444 499.5 456.5Q487 469 469 469H384V427Z","m-bookmark-outline":"M363 384 256 337 149 384V107H363ZM363 64H149Q132 64 119.5 76.5Q107 89 107 107V448L256 384L405 448V107Q405 89 392.5 76.5Q380 64 363 64Z","m-magnify":"M203 64Q240 64 272.0 82.5Q304 101 322.5 133.0Q341 165 341 203Q341 254 308 293L314 299H331L437 405L405 437L299 331V314L293 308Q254 341 203 341Q165 341 133.0 322.5Q101 304 82.5 272.0Q64 240 64.0 202.5Q64 165 82.5 133.0Q101 101 133.0 82.5Q165 64 203 64ZM203 107Q163 107 135.0 135.0Q107 163 107.0 203.0Q107 243 135.0 271.0Q163 299 203.0 299.0Q243 299 271.0 271.0Q299 243 299.0 203.0Q299 163 271.0 135.0Q243 107 203 107Z","m-silverware-fork-knife":"M235 192H192V43H149V192H107V43H64V192Q64 226 87.0 250.5Q110 275 144 277V469H197V277Q231 275 254.0 250.5Q277 226 277 192V43H235ZM341 128V299H395V469H448V43Q420 43 394 56Q371 69 356.0 89.0Q341 109 341 128Z","m-water-outline":"M256 80 240 98 223 119Q202 144 185 169Q159 208 146 234Q128 273 128 304Q128 338 145.0 367.5Q162 397 191.5 414.5Q221 432 256.0 432.0Q291 432 320.5 414.5Q350 397 367.0 367.5Q384 338 384 304Q384 273 366 234Q353 208 327 169Q310 144 289 119L272 98ZM256 147Q257 149 260 152Q276 171 292 193Q312 223 326 253Q341 286 341 304Q341 339 316.5 364.0Q292 389 256.0 389.0Q220 389 195.5 364.0Q171 339 171 304Q171 286 186 253Q200 223 220 193Q236 171 252 152Z","m-scale-bathroom":"M107 43H405Q423 43 435.5 55.5Q448 68 448 85V427Q448 444 435.5 456.5Q423 469 405 469H107Q89 469 76.5 456.5Q64 444 64 427V85Q64 68 76.5 55.5Q89 43 107 43ZM256 85Q221 85 196.0 110.0Q171 135 171 171H240L231 112L275 171H341Q341 135 316.0 110.0Q291 85 256 85ZM107 213V427H405V213Z","m-pill":"M90 241 241 90Q266 65 298.5 56.5Q331 48 364.0 56.5Q397 65 422.0 90.0Q447 115 455.5 147.5Q464 180 455.5 213.0Q447 246 422 271L271 422Q246 447 213.0 455.5Q180 464 147.5 455.5Q115 447 90.0 422.0Q65 397 56.5 364.0Q48 331 56.5 298.5Q65 266 90 241ZM120 271Q104 288 98.0 310.0Q92 332 98 353L226 226L316 316L392 241Q417 216 417.0 180.5Q417 145 392.0 120.0Q367 95 331.5 95.0Q296 95 271 120Z","m-dumbbell":"M439 317 469 287 439 256 363 332 180 149 256 73 225 43 195 73 164 43 119 88 88 58 58 88 88 119 43 164 73 195 43 225 73 256 149 180 332 363 256 439 287 469 317 439 348 469 393 424 424 454 454 424 424 393 469 348Z","m-coffee-outline":"M43 448V405H427V448ZM427 171V107H384V171ZM427 64Q444 64 456.5 76.5Q469 89 469 107V171Q469 188 456.5 200.5Q444 213 427 213H384V277Q384 313 359.0 338.0Q334 363 299 363H171Q135 363 110.0 338.0Q85 313 85 277V64ZM341 107H128V277Q128 295 140.5 307.5Q153 320 171 320H299Q316 320 328.5 307.5Q341 295 341 277Z","m-peanut-outline":"M256 491Q241 491 226 487Q190 480 162.5 455.0Q135 430 123.5 395.0Q112 360 120.0 322.5Q128 285 155 256Q161 250 161.0 242.0Q161 234 155 229Q133 202 128.0 168.0Q123 134 135.0 102.0Q147 70 174.5 48.5Q202 27 235.5 22.0Q269 17 301.0 29.0Q333 41 355 68Q383 103 383.0 148.0Q383 193 355 229Q350 235 350.5 243.5Q351 252 357 257Q382 285 390.5 321.0Q399 357 388.5 392.5Q378 428 350 453Q331 471 306.5 481.0Q282 491 256 491ZM256 64Q226 64 203 83Q187 95 179.0 112.5Q171 130 171 149Q171 179 189 203Q205 221 204.0 245.0Q203 269 185.5 287.0Q168 305 162.5 330.0Q157 355 164.5 379.5Q172 404 191.0 422.0Q210 440 235.0 445.5Q260 451 284.5 443.5Q309 436 326 417Q352 390 352.0 352.0Q352 314 326 286Q309 269 308.0 244.5Q307 220 323 201Q345 173 341.0 138.0Q337 103 309 81Q293 68 275 64ZM256 128Q256 137 262.5 143.0Q269 149 277.5 149.0Q286 149 292.5 143.0Q299 137 299.0 128.0Q299 119 292.5 113.0Q286 107 277.5 107.0Q269 107 262.5 113.0Q256 119 256 128ZM299 405Q307 405 313.5 399.0Q320 393 320.0 384.0Q320 375 313.5 369.0Q307 363 298.5 363.0Q290 363 283.5 369.0Q277 375 277.0 384.0Q277 393 283.5 399.0Q290 405 299 405ZM277 341Q286 341 292.5 335.0Q299 329 299.0 320.0Q299 311 292.5 305.0Q286 299 277.5 299.0Q269 299 262.5 305.0Q256 311 256.0 320.0Q256 329 262.5 335.0Q269 341 277 341ZM235 384Q243 384 249.5 377.5Q256 371 256.0 362.5Q256 354 249.5 347.5Q243 341 234.5 341.0Q226 341 219.5 347.5Q213 354 213.0 362.5Q213 371 219.5 377.5Q226 384 235 384Z","m-bookmark-plus-outline":"M363 384V107H149V384L256 337ZM363 64Q380 64 392.5 76.5Q405 89 405 107V448L256 384L107 448V107Q107 89 119.5 76.5Q132 64 149 64ZM235 149H277V192H320V235H277V277H235V235H192V192H235Z"};
function kygoWelcomeDemo(root){
  var fit=root.querySelector('.wd-fit');if(!fit)return;
  var cv=fit.querySelector('.wd-canvas');
  fit.querySelectorAll('[data-ic]').forEach(function(el){var d=WD_ICONS[el.getAttribute('data-ic')];if(d)el.innerHTML='<svg viewBox="0 0 512 512"><path fill="currentColor" d="'+d+'"/></svg>';});
  var A={};fit.querySelectorAll('[data-a]').forEach(function(el){var k=el.getAttribute('data-a');(A[k]=A[k]||[]).push(el);});
  var B={};fit.querySelectorAll('[data-bar]').forEach(function(el){B[el.getAttribute('data-bar')]=el;});
  function fitScale(){var s=Math.min(1,fit.clientWidth/388)||1;cv.style.transform='scale('+s+')';fit.style.height=(634*s)+'px';}
  fitScale();if(window.ResizeObserver)new ResizeObserver(fitScale).observe(fit);else window.addEventListener('resize',fitScale);
  var T={hurtBars:[300,1100],toHelping:[3600,4000],helpBars:[4000,4800],slideToLog:[6300,6800],insightReset:[7000,7100],todayTap:[6950,7200],sheetUp:[7100,7500],keysUp:[7250,7550],typing:[7600,8600],send:[8600,8750],keysDown:[8650,8950],userBubble:[8650,8900],scroll:[8900,9450],foodLine:[8850,9100],row1:[8950,9200],row2:[9150,9400],total:[9400,9750],tap:[10300,10700],slideToInsight:[11300,11800],badgesIn:[200,500],badgesOut:[6000,6300],badgesBackIn:[11500,11800]};
  function ph(t,s){if(t<=s[0])return 0;if(t>=s[1])return 1;var x=(t-s[0])/(s[1]-s[0]);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;}
  function bt(t,on,off){return ph(t,on)*(1-ph(t,off));}
  function lin(t,s){return Math.min(1,Math.max(0,(t-s[0])/(s[1]-s[0])));}
  function sin(x){return -(Math.cos(Math.PI*x)-1)/2;}
  function osc(ms,leg,lo){if(ms<0)return lo;var k=Math.floor(ms/leg),f=sin((ms%leg)/leg);return k%2===0?lo+(1-lo)*f:1-(1-lo)*f;}
  function each(k,fn){(A[k]||[]).forEach(fn);}
  function op(k,v){each(k,function(e){e.style.opacity=v;});}
  var measure=A.measure[0],body=A.fieldbody[0],typedW=130,room=130;
  function remeasure(){if(measure.offsetWidth)typedW=measure.offsetWidth;if(body.clientWidth)room=Math.max(0,body.clientWidth-3);}
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var start=performance.now(),visible=true,raf=0;
  var FH=26,TH=44,KB=156,AH=16,SCROLL=57,SH=512;
  function frame(now){
    var el=now-start,t=reduce?2400:(el<1000?6800:(el-1000+6800)%12000);
    remeasure();
    var help=bt(t,T.toHelping,T.insightReset);op('help',help);op('hurt',1-help);
    var hb=bt(t,T.hurtBars,T.insightReset),gb=bt(t,T.helpBars,T.insightReset);
    B.h0.style.width=(76*hb)+'%';B.h1.style.width=(58*hb)+'%';B.g0.style.width=(80*gb)+'%';B.g1.style.width=(66*gb)+'%';
    var atLog=ph(t,T.slideToLog)*(1-ph(t,T.slideToInsight));A.track[0].style.transform='translateY('+(-604*atLog)+'px)';
    var tp=bt(t,[T.todayTap[0],T.todayTap[0]+100],[T.todayTap[1]-100,T.todayTap[1]]);
    A.todaybox[0].style.transform='scale('+(1-.03*tp)+')';A.todaybox[0].style.borderColor=tp>.5?'#22c55e':'#e2e8f0';
    op('dim',ph(t,T.sheetUp));A.sheet[0].style.transform='translateY('+((1-ph(t,T.sheetUp))*SH)+'px)';
    var fl=ph(t,T.foodLine);A.foodline[0].style.height=(FH*fl)+'px';A.foodline[0].style.opacity=fl;
    var to=ph(t,T.total);A.totals[0].style.height=(TH*to)+'px';A.totals[0].style.opacity=to;
    A.thread[0].style.transform='translateY('+(-SCROLL*ph(t,T.scroll))+'px)';
    function rise(k,s){var p=ph(t,s);each(k,function(e){e.style.opacity=p;e.style.transform='translateY('+((1-p)*10)+'px)';});}
    rise('bubble',T.userBubble);rise('row1',T.row1);rise('row2',T.row2);
    var ku=bt(t,T.keysUp,T.keysDown);A.kbspace[0].style.height=(KB*ku)+'px';A.kb[0].style.transform='translateY('+((1-ku)*KB)+'px)';
    A.attrib[0].style.height=(AH*(1-ku))+'px';A.attrib[0].style.opacity=1-ku;
    var s0=T.send[0],s1=T.send[1],on=bt(t,[T.sheetUp[1]-100,T.sheetUp[1]],[s0,s1]);
    A.field[0].style.borderColor=on>.5?'#22c55e':'#e2e8f0';A.field[0].style.borderWidth=on>.5?'1.5px':'1px';op('ring',on);
    var has=bt(t,[T.typing[0],T.typing[0]+80],[s0,s0+80]);
    op('phA',1-ph(t,[T.typing[0],T.typing[0]+80]));op('phB',ph(t,[s0+80,s1+100]));
    var shown=typedW*lin(t,T.typing);A.typedclip[0].style.width=Math.min(shown,room)+'px';A.typedclip[0].style.opacity=1-ph(t,[s0,s0+80]);
    A.typedshift[0].style.transform='translateX('+(-Math.max(0,shown-room))+'px)';
    op('caret',bt(t,[T.typing[0],T.typing[0]+40],[s0,s0+80]));op('mic',1-has);
    A.send[0].style.width=(39*has)+'px';A.send[0].style.opacity=has;
    A.logbtn[0].style.transform='translateY('+(-2*bt(t,[T.tap[0],T.tap[0]+120],[T.tap[1]-150,T.tap[1]]))+'px)';
    var rp=ph(t,T.tap);A.ripple[0].style.opacity=rp>0&&rp<1?.45*(1-rp):0;A.ripple[0].style.transform='scale('+(1+2.4*rp)+')';
    var entry=reduce?1:ph(el,T.badgesIn);
    var sh=entry*(1-ph(t,T.badgesOut)+ph(t,T.badgesBackIn));
    [['wd-b1',0],['wd-b2',1300]].forEach(function(b){var bob=reduce?.5:osc(el-b[1],1750,.5);each(b[0],function(e){e.style.opacity=sh;e.style.transform='translateY('+((bob*2-1)*7)+'px) scale('+(.85+.15*sh)+')';});});
    A.float[0].style.transform='translateY('+(reduce?0:-8*osc(el,3000,0))+'px)';
    if(!reduce&&visible)raf=requestAnimationFrame(frame);else raf=0;
  }
  if(window.IntersectionObserver)new IntersectionObserver(function(en){visible=en[0].isIntersecting;if(visible&&!raf&&!reduce)raf=requestAnimationFrame(frame);}).observe(fit);
  raf=requestAnimationFrame(frame);
}

class KygoHeroSection extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  connectedCallback() {
    __ensureKygoCta();
    this.render();
    kygoWelcomeDemo(this.shadowRoot);
    this.setupEvents();
    __seo(this, 'Kygo Health: See how your food affects your sleep, energy, and recovery. Kygo runs on iOS, Android, and the web at app.kygo.app, with one account and one plan across all three. The free app connects nutrition data with Apple Watch, Oura Ring, Garmin, WHOOP, Polar, Fitbit, and Samsung Galaxy Watch to reveal food-body correlations. AI photo logging identifies meals in seconds from over 5 million foods. Unlike MyFitnessPal or Lose It, Kygo shows how what you eat impacts deep sleep, HRV, resting heart rate, and recovery, not just calorie totals. Correlations appear after 7 days of logging. Try it free for 7 days, then $49.99 a year.');
    // No structured-data injection here: the homepage Organization + SoftwareApplication
    // JSON-LD is the single source of truth in the Wix head (see docs/wix-global-code.md,
    // Blocks 2 & 3). This component previously injected duplicate, stale copies.
  }
  setupEvents() {
    const secondaryBtn = this.shadowRoot.querySelector('.cta-secondary');

    if (secondaryBtn) {
      secondaryBtn.addEventListener('click', e => {
        e.preventDefault();
        const target = parent.document.getElementById('kygo-insights-steps');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.parent.location.hash = 'kygo-insights-steps';
        }
      });
    }
  }
  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host{--dark:#0F172A;--navy:#0F172A;--light:#F8FAFC;--green:#22C55E;--green-dark:#16A34A;--green-glow:rgba(34,197,94,0.12);--gray-400:#94A3B8;--green-text:#15803D;--gray-500:#64748B;--gray-600:#475569;--border:#E2E8F0;--red:#EF4444;display:block;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;background:#F1F5F9;color:var(--dark);line-height:1.6;-webkit-font-smoothing:antialiased}
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}

        .hero{position:relative;padding:clamp(48px,6vw,84px) 20px clamp(52px,6vw,80px);background:#F1F5F9;border-bottom:1px solid #E2E8F0;overflow:hidden}
        .hero-glow{position:absolute;top:-160px;right:-80px;width:640px;height:640px;max-width:120vw;background:radial-gradient(circle,var(--green-glow) 0%,transparent 62%);pointer-events:none}
        .container{max-width:1180px;margin:0 auto;position:relative}
        .hero-row{display:flex;flex-wrap:wrap;gap:clamp(40px,5vw,64px);align-items:center}

        /* ---- Left column (copy) ---- */
        .hero-copy{flex:1 1 420px;min-width:0}
        .hero-copy h1{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:clamp(34px,5.4vw,52px);line-height:1.05;letter-spacing:-0.03em;margin-bottom:20px;color:var(--dark);animation:hiwUp .6s ease-out .06s both}
        .hero-copy h1 .highlight{color:var(--green-dark)}
        .hero-subheadline{font-size:clamp(16px,2.2vw,19px);color:var(--gray-600);max-width:440px;margin-bottom:30px;line-height:1.6;animation:hiwUp .6s ease-out .12s both}
        .cta-group-top{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:16px;animation:hiwUp .6s ease-out .18s both}
        .cta-primary{display:inline-flex;align-items:center;justify-content:center;gap:9px;background:var(--green);color:#0F172A;font-weight:600;font-size:16px;padding:15px 26px;border-radius:12px;white-space:nowrap;text-decoration:none;box-shadow:0 10px 24px -8px rgba(34,197,94,0.5);transition:transform .2s,background .2s;border:none;cursor:pointer}
        .cta-primary:hover{transform:translateY(-2px);background:var(--green-dark)}
        .cta-primary svg{width:20px;height:20px;flex-shrink:0}
        .cta-android{display:inline-flex;align-items:center;justify-content:center;gap:9px;background:var(--dark);color:#fff;font-weight:600;font-size:16px;padding:15px 26px;border-radius:12px;white-space:nowrap;text-decoration:none;transition:transform .2s,background .2s;border:none;cursor:pointer}
        .cta-android:hover{transform:translateY(-2px);background:var(--navy)}
        .cta-android svg{width:20px;height:20px;flex-shrink:0}
        .risk-reversal{font-size:14px;color:var(--gray-600);font-weight:500;margin-bottom:14px;animation:hiwUp .6s ease-out .24s both}
        .cta-secondary{display:inline-flex;align-items:center;gap:8px;font-weight:600;font-size:15px;color:var(--green-text);text-decoration:none;cursor:pointer;background:none;border:none;transition:gap .2s ease,color .2s ease;animation:hiwUp .6s ease-out .3s both}
        .cta-secondary:hover{color:#15803d;gap:12px}
        .cta-secondary svg{width:16px;height:16px;flex-shrink:0}

        /* ---- Right column (animated phone) ---- */
        .hero-demo{flex:1 1 380px;min-width:0;max-width:100%;display:flex;flex-direction:column;align-items:center;animation:hiwUp .7s ease-out .2s both}
        /* Phone: the app's Welcome demo (mobile/src/components/onboarding/welcomeDemo), same screens, sizes and 12 s timing */
        .wd-fit{position:relative;width:100%;max-width:388px;height:634px;margin:0 auto}.wd-canvas{position:absolute;left:0;top:0;width:388px;height:634px;transform-origin:0 0;pointer-events:none;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;line-height:normal;-webkit-font-smoothing:antialiased;text-align:left}.wd-canvas div{display:flex;flex-direction:column;position:relative;flex-shrink:0;box-sizing:border-box;min-width:0}.wd-canvas .wd-row{flex-direction:row}.wd-canvas .wd-t{display:block;white-space:nowrap;line-height:normal;margin:0;padding:0}.wd-canvas .wd-t span{line-height:inherit}.wd-canvas .wd-ic{display:block;flex-shrink:0;font-style:normal}.wd-canvas .wd-ic svg{display:block;width:100%;height:100%}.wd-canvas img{display:block;max-width:none}.wd-glow{position:absolute!important;left:-80px;top:-80px;width:548px;height:794px;background:radial-gradient(closest-side,rgba(15,23,42,.1) 0%,rgba(15,23,42,.07) 65%,rgba(15,23,42,0) 100%)}.wd-device{position:absolute!important;left:44px;top:8px;width:300px;height:626px;border-radius:44px;background:#000;border:1.5px solid rgba(248,250,252,.3);box-shadow:0 18px 28px rgba(0,0,0,.28)}.wd-screen{position:absolute!important;left:9.5px;top:9.5px;width:278px;height:604px;border-radius:33px;overflow:hidden;background:#f8fafc}.wd-island{position:absolute!important;top:18.5px;left:105.5px;width:86px;height:25px;border-radius:12.5px;background:#000}.wd-track{width:278px;height:1208px}.wd-page{width:278px;height:604px}.wd-badge{position:absolute!important}.wd-b1{left:0;top:28px}.wd-b2{right:0;top:556px}
        .patent-notice{position:relative;z-index:40;margin-top:40px;font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:var(--gray-600);font-weight:600;text-align:center;animation:hiwUp .6s ease-out .5s both}
        .hero-demo .cta-secondary{margin-top:18px}

        /* ---- Keyframes ---- */
        @keyframes hiwUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}

        /* ---- Mobile tuning ---- */
        /* Center the copy + stack full-width CTAs once columns wrap */
        @media(max-width:860px){
          .hero-copy{text-align:center}
          .hero-subheadline{margin-left:auto;margin-right:auto}
          .cta-group-top{justify-content:center}
        }
        @media(max-width:600px){
          .cta-group-top{flex-direction:column;align-items:stretch}
          .cta-primary,.cta-android{width:100%}
        }

        /* ---- Reduced motion: the phone holds still (its script checks this too) ---- */
        @media (prefers-reduced-motion: reduce){*{animation:none !important;transition:none !important}}
      </style>
      <section class="hero">
        <div class="hero-glow"></div>
        <div class="container">
          <div class="hero-row">
            <!-- Left column: copy + CTAs -->
            <div class="hero-copy">
              <h1>See how your food affects your <span class="highlight">sleep, energy, and recovery</span></h1>
              <p class="hero-subheadline">Kygo connects your wearables with nutrition tracking to reveal personalized correlations, so you can stop guessing and start understanding your body. On iOS, Android, and web.</p>
              <div class="cta-group-top">
                <kygo-cta slug="home-hero" surface="home" align="left" note=""></kygo-cta>
              </div>
              <p class="risk-reversal">Two minute setup&nbsp;&nbsp;•&nbsp;&nbsp;7-day free trial&nbsp;&nbsp;•&nbsp;&nbsp;Cancel anytime</p>
            </div>

            <!-- Right column: animated phone -->
            <div class="hero-demo">
              <div class="wd-fit" role="img" aria-label="Kygo app preview: an insight showing late caffeine lowers HRV, and an afternoon iced latte and almonds logged by typing them"><div class="wd-canvas" aria-hidden="true"><div class="wd-glow"></div><div class="wd-device" data-a="float"><div class="wd-screen"><div class="wd-track" data-a="track"><div class="wd-page" style="padding:44px 14px 0;background:#f8fafc"><div class="wd-row" style="height:32px;align-items:center;justify-content:space-between"><i class="wd-ic" data-ic="i-chevron-back" style="width:18px;height:18px;color:#0f172a;"></i><span class="wd-t" style="position:absolute;left:0;right:0;text-align:center;font-size:16px;font-weight:700;color:#0f172a">HRV</span><div style="padding:3px 8px;border-radius:999px;background:rgba(34,197,94,0.14)"><span class="wd-t" style="font-size:10px;font-weight:600;color:#22c55e">Day 52</span></div></div><div class="wd-row" style="margin-top:6px;border-bottom:1px solid #e2e8f0"><div style="margin-right:18px;padding:8px 0"><div class="wd-row" style="align-items:center"><span class="wd-t" style="font-size:12px;font-weight:600;color:#64748b">Helping</span><span class="wd-t" style="font-size:12px;font-weight:700;color:#22c55e">&nbsp;3</span></div><div class="wd-row" data-a="help" style="align-items:center;position:absolute;top:8px;left:0"><span class="wd-t" style="font-size:12px;font-weight:600;color:#0f172a">Helping</span><span class="wd-t" style="font-size:12px;font-weight:700;color:#22c55e">&nbsp;3</span></div><div data-a="help" style="position:absolute;left:0;right:0;bottom:-1px;height:2px;border-radius:1px;background:#22c55e"></div></div><div style="margin-right:18px;padding:8px 0"><div class="wd-row" style="align-items:center"><span class="wd-t" style="font-size:12px;font-weight:600;color:#64748b">Hurting</span><span class="wd-t" style="font-size:12px;font-weight:700;color:#ef4444">&nbsp;2</span></div><div class="wd-row" data-a="hurt" style="align-items:center;position:absolute;top:8px;left:0"><span class="wd-t" style="font-size:12px;font-weight:600;color:#0f172a">Hurting</span><span class="wd-t" style="font-size:12px;font-weight:700;color:#ef4444">&nbsp;2</span></div><div data-a="hurt" style="position:absolute;left:0;right:0;bottom:-1px;height:2px;border-radius:1px;background:#ef4444"></div></div><div style="margin-right:18px;padding:8px 0"><div class="wd-row" style="align-items:center"><span class="wd-t" style="font-size:12px;font-weight:600;color:#64748b">Developing</span><span class="wd-t" style="font-size:12px;font-weight:700;color:#64748b">&nbsp;14</span></div></div></div><div class="wd-row" style="align-items:center;margin:10px 0 8px"><i class="wd-ic" data-ic="i-phone-portrait-outline" style="width:11px;height:11px;color:#64748b;"></i><span class="wd-t" style="font-size:10px;margin-left:4px;color:#64748b">Data from Apple Health · Oura</span></div><div><div data-a="hurt"><div style="border-radius:16px;border:1px solid #e2e8f0;padding:14px;margin-bottom:10px;background:#ffffff"><span class="wd-t" style="font-size:9px;letter-spacing:.8px;font-weight:600;color:#64748b">WHAT WE SEE</span><span class="wd-t" style="font-size:17px;line-height:22px;margin-top:6px;font-weight:600;color:#0f172a;white-space:normal">Late caffeine is your <span style="color:#ef4444">biggest drag</span> on HRV.</span><div class="wd-row" style="margin-top:12px;padding-top:10px;border-top:1px solid #e2e8f0"><div style="flex:1"><span class="wd-t" style="font-size:9px;letter-spacing:.8px;font-weight:600;color:#64748b">TRACKING</span><span class="wd-t" style="font-size:13px;margin-top:3px;font-weight:600;color:#0f172a">52 days</span></div><div style="flex:1"><span class="wd-t" style="font-size:9px;letter-spacing:.8px;font-weight:600;color:#64748b">AVERAGE</span><span class="wd-t" style="font-size:13px;margin-top:3px;font-weight:600;color:#0f172a">31 ms</span></div><div style="flex:1"><span class="wd-t" style="font-size:9px;letter-spacing:.8px;font-weight:600;color:#64748b">RANGE</span><span class="wd-t" style="font-size:13px;margin-top:3px;font-weight:600;color:#0f172a">18–49</span></div></div></div><div style="border-radius:16px;border:1px solid #e2e8f0;padding:14px;margin-bottom:10px;background:#ffffff"><div class="wd-row" style="align-items:center;justify-content:space-between"><span class="wd-t" style="flex:1;font-size:14px;margin-right:8px;font-weight:700;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Late caffeine</span><div style="padding:3px 8px;border-radius:999px;background:rgba(239,68,68,0.14)"><span class="wd-t" style="font-size:11px;font-weight:700;color:#ef4444">−8 ms</span></div></div><span class="wd-t" style="font-size:12px;line-height:17px;margin-top:8px;color:#64748b;white-space:normal">Days you have caffeine after 2 pm, your HRV runs <span style="font-weight:700;color:#ef4444">8 ms lower</span> the next morning.</span><div style="margin-top:10px;border-radius:12px;padding:8px 10px;background:rgba(100,116,139,0.05)"><div class="wd-row" style="align-items:center;margin:3px 0"><span class="wd-t" style="width:68px;font-size:10px;font-weight:500;color:#0f172a;white-space:nowrap;overflow:hidden">Before 2 pm</span><div style="flex:1;height:8px;border-radius:4px;border:1px solid #e2e8f0;margin:0 6px;overflow:hidden;background:#ffffff"><div data-bar="h0" style="height:100%;width:0;border-radius:4px;background:#64748b"></div></div><span class="wd-t" style="width:34px;text-align:right;font-size:10px;font-weight:600;color:#0f172a">34 ms</span></div><div class="wd-row" style="align-items:center;margin:3px 0"><span class="wd-t" style="width:68px;font-size:10px;font-weight:500;color:#0f172a;white-space:nowrap;overflow:hidden">After 2 pm</span><div style="flex:1;height:8px;border-radius:4px;border:1px solid #e2e8f0;margin:0 6px;overflow:hidden;background:#ffffff"><div data-bar="h1" style="height:100%;width:0;border-radius:4px;background:#ef4444"></div></div><span class="wd-t" style="width:34px;text-align:right;font-size:10px;font-weight:600;color:#0f172a">26 ms</span></div></div><div class="wd-row" style="align-items:center;margin-top:10px"><div style="width:22px;height:18px;border-radius:6px;align-items:center;justify-content:center;margin-right:6px;background:#1e293b"><span class="wd-t" style="font-size:10px;font-weight:700;color:#f8fafc">#1</span></div><span class="wd-t" style="flex:1;font-size:10px;color:#64748b;white-space:nowrap;overflow:hidden"><span style="font-weight:600;color:#0f172a">Likely real</span> · 41 days · next morning</span></div></div></div><div data-a="help" style="position:absolute;top:0;left:0;right:0;bottom:0;opacity:0"><div style="border-radius:16px;border:1px solid #e2e8f0;padding:14px;margin-bottom:10px;background:#ffffff"><span class="wd-t" style="font-size:9px;letter-spacing:.8px;font-weight:600;color:#64748b">WHAT WE SEE</span><span class="wd-t" style="font-size:17px;line-height:22px;margin-top:6px;font-weight:600;color:#0f172a;white-space:normal">Magnesium is your <span style="color:#22c55e">biggest boost</span> to HRV.</span><div class="wd-row" style="margin-top:12px;padding-top:10px;border-top:1px solid #e2e8f0"><div style="flex:1"><span class="wd-t" style="font-size:9px;letter-spacing:.8px;font-weight:600;color:#64748b">TRACKING</span><span class="wd-t" style="font-size:13px;margin-top:3px;font-weight:600;color:#0f172a">52 days</span></div><div style="flex:1"><span class="wd-t" style="font-size:9px;letter-spacing:.8px;font-weight:600;color:#64748b">AVERAGE</span><span class="wd-t" style="font-size:13px;margin-top:3px;font-weight:600;color:#0f172a">31 ms</span></div><div style="flex:1"><span class="wd-t" style="font-size:9px;letter-spacing:.8px;font-weight:600;color:#64748b">RANGE</span><span class="wd-t" style="font-size:13px;margin-top:3px;font-weight:600;color:#0f172a">18–49</span></div></div></div><div style="border-radius:16px;border:1px solid #e2e8f0;padding:14px;margin-bottom:10px;background:#ffffff"><div class="wd-row" style="align-items:center;justify-content:space-between"><span class="wd-t" style="flex:1;font-size:14px;margin-right:8px;font-weight:700;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Magnesium 300 mg+</span><div style="padding:3px 8px;border-radius:999px;background:rgba(34,197,94,0.14)"><span class="wd-t" style="font-size:11px;font-weight:700;color:#22c55e">+6 ms</span></div></div><span class="wd-t" style="font-size:12px;line-height:17px;margin-top:8px;color:#64748b;white-space:normal">Days you get 300 mg+ of magnesium, your HRV runs <span style="font-weight:700;color:#22c55e">6 ms higher</span> the next morning.</span><div style="margin-top:10px;border-radius:12px;padding:8px 10px;background:rgba(100,116,139,0.05)"><div class="wd-row" style="align-items:center;margin:3px 0"><span class="wd-t" style="width:68px;font-size:10px;font-weight:500;color:#0f172a;white-space:nowrap;overflow:hidden">300 mg+</span><div style="flex:1;height:8px;border-radius:4px;border:1px solid #e2e8f0;margin:0 6px;overflow:hidden;background:#ffffff"><div data-bar="g0" style="height:100%;width:0;border-radius:4px;background:#22c55e"></div></div><span class="wd-t" style="width:34px;text-align:right;font-size:10px;font-weight:600;color:#0f172a">35 ms</span></div><div class="wd-row" style="align-items:center;margin:3px 0"><span class="wd-t" style="width:68px;font-size:10px;font-weight:500;color:#0f172a;white-space:nowrap;overflow:hidden">Under 300</span><div style="flex:1;height:8px;border-radius:4px;border:1px solid #e2e8f0;margin:0 6px;overflow:hidden;background:#ffffff"><div data-bar="g1" style="height:100%;width:0;border-radius:4px;background:#64748b"></div></div><span class="wd-t" style="width:34px;text-align:right;font-size:10px;font-weight:600;color:#0f172a">29 ms</span></div></div><div class="wd-row" style="align-items:center;margin-top:10px"><div style="width:22px;height:18px;border-radius:6px;align-items:center;justify-content:center;margin-right:6px;background:#22c55e"><span class="wd-t" style="font-size:10px;font-weight:700;color:#f8fafc">#1</span></div><span class="wd-t" style="flex:1;font-size:10px;color:#64748b;white-space:nowrap;overflow:hidden"><span style="font-weight:600;color:#0f172a">Likely real</span> · 38 days · next morning</span></div></div></div></div></div><div class="wd-page" style="overflow:hidden;background:#f8fafc"><div style="padding:44px 12px 0"><div style="height:30px;align-items:center;justify-content:center"><span class="wd-t" style="font-size:13px;font-weight:600;color:#0f172a">Today</span><div class="wd-row" style="position:absolute;right:0;gap:5px"><div style="width:22px;height:22px;border-radius:6px;border:1px solid #e2e8f0;background:#ffffff;align-items:center;justify-content:center"><i class="wd-ic" data-ic="i-chatbubble-ellipses-outline" style="width:11px;height:11px;color:#0f172a;"></i></div><div style="width:22px;height:22px;border-radius:6px;border:1px solid #e2e8f0;background:#ffffff;align-items:center;justify-content:center"><i class="wd-ic" data-ic="i-settings-outline" style="width:11px;height:11px;color:#0f172a;"></i></div></div></div><div style="margin-top:10px;border:1px solid #e2e8f0;border-radius:14px;padding:11px;background:#ffffff"><div class="wd-row" style="align-items:center;justify-content:space-between"><span class="wd-t" style="font-size:11.5px;font-weight:600;color:#0f172a">Good afternoon, David</span><div class="wd-row" style="align-items:center;gap:3px"><i class="wd-ic" data-ic="i-flame" style="width:11px;height:11px;color:#22c55e;"></i><span class="wd-t" style="font-size:11px;font-weight:700;color:#22c55e">6</span></div></div><div class="wd-row" style="gap:6px;margin-top:9px"><div class="wd-row" data-a="todaybox" style="flex:1;height:33px;border-radius:8px;border:1px solid #e2e8f0;padding:0 8px 0 10px;align-items:center;justify-content:space-between;background:#f8fafc"><span class="wd-t" style="font-size:11px;line-height:16px;color:#64748b">What did you eat?</span><i class="wd-ic" data-ic="i-mic-outline" style="width:13px;height:13px;color:#0f172a;"></i></div><div style="width:40px;height:33px;border-radius:8px;align-items:center;justify-content:center;background:#22c55e"><i class="wd-ic" data-ic="i-camera-outline" style="width:15px;height:15px;color:#ffffff;"></i></div></div><div class="wd-row" style="flex-wrap:wrap;gap:5px;margin-top:7px"><div style="width:53px;height:42px;border-radius:8px;border:1px solid #e2e8f0;align-items:center;justify-content:center;gap:3px;background:#f8fafc"><i class="wd-ic" data-ic="m-barcode-scan" style="width:13px;height:13px;color:#0f172a;"></i><span class="wd-t" style="font-size:7.5px;font-weight:600;color:#0f172a;white-space:nowrap">Barcode</span></div><div style="width:53px;height:42px;border-radius:8px;border:1px solid #e2e8f0;align-items:center;justify-content:center;gap:3px;background:#f8fafc"><i class="wd-ic" data-ic="m-bookmark-outline" style="width:13px;height:13px;color:#0f172a;"></i><span class="wd-t" style="font-size:7.5px;font-weight:600;color:#0f172a;white-space:nowrap">Saved</span></div><div style="width:53px;height:42px;border-radius:8px;border:1px solid #e2e8f0;align-items:center;justify-content:center;gap:3px;background:#f8fafc"><i class="wd-ic" data-ic="m-magnify" style="width:13px;height:13px;color:#0f172a;"></i><span class="wd-t" style="font-size:7.5px;font-weight:600;color:#0f172a;white-space:nowrap">Search</span></div><div style="width:53px;height:42px;border-radius:8px;border:1px solid #e2e8f0;align-items:center;justify-content:center;gap:3px;background:#f8fafc"><i class="wd-ic" data-ic="m-silverware-fork-knife" style="width:13px;height:13px;color:#0f172a;"></i><span class="wd-t" style="font-size:7.5px;font-weight:600;color:#0f172a;white-space:nowrap">Custom</span></div><div style="width:53px;height:42px;border-radius:8px;border:1px solid #e2e8f0;align-items:center;justify-content:center;gap:3px;background:#f8fafc"><i class="wd-ic" data-ic="m-water-outline" style="width:13px;height:13px;color:#0f172a;"></i><span class="wd-t" style="font-size:7.5px;font-weight:600;color:#0f172a;white-space:nowrap">Water</span></div><div style="width:53px;height:42px;border-radius:8px;border:1px solid #e2e8f0;align-items:center;justify-content:center;gap:3px;background:#f8fafc"><i class="wd-ic" data-ic="m-scale-bathroom" style="width:13px;height:13px;color:#0f172a;"></i><span class="wd-t" style="font-size:7.5px;font-weight:600;color:#0f172a;white-space:nowrap">Weight</span></div><div style="width:53px;height:42px;border-radius:8px;border:1px solid #e2e8f0;align-items:center;justify-content:center;gap:3px;background:#f8fafc"><i class="wd-ic" data-ic="m-pill" style="width:13px;height:13px;color:#0f172a;"></i><span class="wd-t" style="font-size:7.5px;font-weight:600;color:#0f172a;white-space:nowrap">Supplements</span></div><div style="width:53px;height:42px;border-radius:8px;border:1px solid #e2e8f0;align-items:center;justify-content:center;gap:3px;background:#f8fafc"><i class="wd-ic" data-ic="m-dumbbell" style="width:13px;height:13px;color:#0f172a;"></i><span class="wd-t" style="font-size:7.5px;font-weight:600;color:#0f172a;white-space:nowrap">Workout</span></div></div></div><div style="margin-top:10px;height:309px;border:1px solid #e2e8f0;border-radius:19px;padding:15px;background:#ffffff"><div class="wd-row" style="justify-content:space-between;align-items:baseline"><span class="wd-t" style="font-size:10.5px;line-height:14px;font-weight:600;color:#0f172a">Coffee today</span><span class="wd-t" style="font-size:8.5px;line-height:11px;color:#94a3b8">Logged 8:10 AM</span></div><div style="flex:1;margin-top:8px;align-items:center;justify-content:center"><svg width="123.59" height="128.00" viewBox="0 0 112 116"><defs><clipPath id="wdcup"><path d="M10 28 H84 L79 92 Q77 102 67 102 H27 Q17 102 15 92 Z"/></clipPath></defs><path d="M38 22 C32 16 44 10 38 3" fill="none" stroke="#edf1f5" stroke-width="5" stroke-linecap="round"/><path d="M56 22 C50 16 62 10 56 3" fill="none" stroke="#edf1f5" stroke-width="5" stroke-linecap="round"/><rect x="0" y="105" width="94" height="9" rx="4.5" fill="#edf1f5"/><path d="M82 42 H88 Q102 42 102 58 Q102 74 88 76 H80" fill="none" stroke="#edf1f5" stroke-width="9" stroke-linejoin="round"/><path d="M10 28 H84 L79 92 Q77 102 67 102 H27 Q17 102 15 92 Z" fill="#edf1f5"/><rect x="0" y="38" width="112" height="64" fill="#22c55e" clip-path="url(#wdcup)"/><path d="M22 40 L26 88" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/></svg></div><div style="align-items:center;margin-top:10px"><span class="wd-t" style="font-size:15px;line-height:19px;font-weight:700;letter-spacing:-.2px;color:#0f172a">1st coffee today</span><span class="wd-t" style="margin-top:3px;font-size:9.5px;line-height:14px;color:#64748b">Coffee. You usually have 1 by now.</span></div><div class="wd-row" style="margin-top:10px;align-items:center;gap:8px;padding:8px;border-radius:11px;background:#f1f5f9"><div style="width:26px;height:26px;border-radius:8px;align-items:center;justify-content:center;background:#ffffff"><i class="wd-ic" data-ic="i-moon-outline" style="width:13px;height:13px;color:#22c55e;"></i></div><div style="flex:1"><span class="wd-t" style="font-size:10.5px;line-height:14px;font-weight:600;color:#0f172a">Late cups can cut sleep</span><span class="wd-t" style="font-size:9px;line-height:12px;font-weight:500;color:#64748b">Your last cup is usually 2 PM</span></div><i class="wd-ic" data-ic="i-chevron-forward" style="width:12px;height:12px;color:#94a3b8;"></i></div></div></div><div data-a="dim" style="position:absolute;top:0;left:0;right:0;bottom:0;opacity:0;background:rgba(0,0,0,0.5)"></div><div data-a="sheet" style="position:absolute;left:0;right:0;top:92px;height:512px;border-radius:14px 14px 0 0;overflow:hidden;background:#f8fafc;transform:translateY(512px)"><div style="height:15px;align-items:center;padding-top:6px"><div style="width:25px;height:3px;border-radius:2px;opacity:.3;background:#64748b"></div></div><div class="wd-row" style="height:34px;align-items:center;gap:6px;padding:0 14px"><span class="wd-t" style="font-size:14px;font-weight:600;color:#0f172a">Log food</span><div style="flex:1;align-items:flex-end"><div class="wd-row" style="height:25px;border-radius:6px;border:1px solid #e2e8f0;padding:0 7px;align-items:center;gap:4px;background:#ffffff"><i class="wd-ic" data-ic="m-coffee-outline" style="width:11px;height:11px;color:#0f172a;"></i><span class="wd-t" style="font-size:10px;font-weight:600;color:#0f172a">Snack</span><span class="wd-t" style="font-size:10px;color:#64748b">·</span><span class="wd-t" style="font-size:10px;font-weight:500;color:#0f172a">3:40 PM</span><i class="wd-ic" data-ic="i-chevron-down" style="width:10px;height:10px;color:#64748b;"></i></div></div><i class="wd-ic" data-ic="i-close" style="width:15px;height:15px;color:#64748b;"></i></div><div class="wd-row" data-a="foodline" style="padding:0 14px;align-items:center;justify-content:space-between;overflow:hidden;height:0;opacity:0"><div class="wd-row" style="align-items:baseline;gap:3px"><span class="wd-t" style="font-size:12px;font-weight:700;color:#0f172a">Food</span><span class="wd-t" style="font-size:9px;font-weight:500;color:#64748b">2</span></div><div class="wd-row" style="gap:5px"><div class="wd-row" style="height:21px;border-radius:6px;border:1px solid #e2e8f0;padding:0 7px;align-items:center;gap:3px;background:#ffffff"><span class="wd-t" style="font-size:9px;font-weight:600;color:#0f172a">Scale all</span><i class="wd-ic" data-ic="i-chevron-down" style="width:10px;height:10px;color:#64748b;"></i></div><div class="wd-row" style="height:21px;border-radius:6px;border:1px solid #e2e8f0;padding:0 7px;align-items:center;gap:3px;background:#ffffff"><i class="wd-ic" data-ic="m-bookmark-plus-outline" style="width:11px;height:11px;color:#15803d;"></i><span class="wd-t" style="font-size:9px;font-weight:600;color:#15803d">Save</span></div></div></div><div style="flex:1;flex-shrink:1;padding:0 14px;overflow:hidden"><div data-a="thread"><div style="height:152px;padding-top:6px"><div class="wd-row" style="align-items:center;gap:5px;margin-bottom:4px"><div style="width:15px;height:15px;border-radius:5px;align-items:center;justify-content:center;background:rgba(34,197,94,0.15)"><img src="https://static.wixstatic.com/media/273a63_d0b94a6b9cb54aff93a61cb4f2229b21~mv2.png/v1/crop/x_138,y_134,w_720,h_720/fill/w_160,h_160,al_c/kygo-logo.png" alt="" style="width:10px;height:10px;object-fit:contain"></div><span class="wd-t" style="font-size:9px;font-weight:500;color:#64748b">Kygo Advisor</span></div><div style="align-self:flex-start;max-width:85%;border:1px solid #e2e8f0;border-radius:4px 12px 12px 12px;padding:8px 11px;background:#ffffff"><span class="wd-t" style="font-size:11px;line-height:15px;color:#0f172a">What did you have?</span><span class="wd-t" style="margin-top:1px;font-size:9.5px;line-height:13px;font-weight:500;color:#64748b">1,240 cal left today · 86g protein</span></div><div style="margin-top:8px;align-items:flex-start;gap:6px"><div class="wd-row" style="height:28px;border-radius:14px;border:1px solid #e2e8f0;padding:0 10px;align-items:center;gap:5px;background:#ffffff"><i class="wd-ic" data-ic="i-refresh" style="width:11px;height:11px;color:#0f172a;"></i><span class="wd-t" style="font-size:10px;font-weight:500;color:#0f172a">Yesterday's snack again</span><span class="wd-t" style="font-size:9.5px;color:#64748b">180 cal</span></div><div class="wd-row" style="gap:6px"><div class="wd-row" style="height:28px;border-radius:14px;border:1px solid #e2e8f0;padding:0 10px;align-items:center;gap:5px;background:#ffffff"><i class="wd-ic" data-ic="i-time-outline" style="width:11px;height:11px;color:#0f172a;"></i><span class="wd-t" style="font-size:10px;font-weight:500;color:#0f172a">Recent</span></div><div class="wd-row" style="height:28px;border-radius:14px;border:1px solid #e2e8f0;padding:0 10px;align-items:center;gap:5px;background:#ffffff"><i class="wd-ic" data-ic="i-bookmark-outline" style="width:11px;height:11px;color:#0f172a;"></i><span class="wd-t" style="font-size:10px;font-weight:500;color:#0f172a">Saved</span></div></div></div></div><div data-a="bubble" style="height:31px;margin-bottom:8px;align-items:flex-end;opacity:0"><div style="max-width:80%;height:31px;justify-content:center;padding:0 11px;border-radius:14px 14px 3px 14px;background:#0f172a"><span class="wd-t" style="font-size:11px;line-height:15px;color:#ffffff">Iced latte and almonds</span></div></div><div data-a="row1" style="height:88px;margin-bottom:8px;border:1px solid #e2e8f0;border-radius:14px;padding:9px 9px 9px 8px;justify-content:space-between;background:#ffffff;opacity:0"><div class="wd-row" style="align-items:center"><div style="width:28px;height:28px;border-radius:8px;align-items:center;justify-content:center;margin-right:8px;background:#f1f5f9"><i class="wd-ic" data-ic="m-coffee-outline" style="width:15px;height:15px;color:#0f172a;"></i></div><div style="flex:1"><div class="wd-row" style="align-items:center"><span class="wd-t" style="font-size:12px;font-weight:600;color:#0f172a">Iced latte</span><i class="wd-ic" data-ic="i-chevron-down" style="width:10px;height:10px;color:#64748b;margin-left:3px"></i></div></div></div><div class="wd-row" style="align-items:center;gap:8px"><div style="flex:1"><span class="wd-t" style="font-size:12.5px;line-height:15px;font-weight:600;color:#0f172a">130<span style="font-size:9px;font-weight:400;color:#64748b"> cal</span></span><span class="wd-t" style="margin-top:1px;font-size:8.5px;color:#64748b">8P · 13C · 5F</span></div><div class="wd-row" style="width:58%;height:30px;border-radius:8px;border:1px solid #e2e8f0;overflow:hidden;background:#f8fafc"><div style="width:28px;align-items:center;justify-content:center"><i class="wd-ic" data-ic="i-remove" style="width:13px;height:13px;color:#0f172a;"></i></div><div class="wd-row" style="flex:1;border-left:1px solid #e2e8f0;border-right:1px solid #e2e8f0;align-items:center;justify-content:center;gap:4px;padding:0 5px;background:#ffffff"><span class="wd-t" style="font-size:11px;font-weight:600;color:#0f172a">16<span style="font-weight:400;"> oz</span></span><i class="wd-ic" data-ic="i-chevron-down" style="width:10px;height:10px;color:#64748b;"></i></div><div style="width:28px;align-items:center;justify-content:center"><i class="wd-ic" data-ic="i-add" style="width:13px;height:13px;color:#0f172a;"></i></div></div></div></div><div data-a="row2" style="height:88px;margin-bottom:8px;border:1px solid #e2e8f0;border-radius:14px;padding:9px 9px 9px 8px;justify-content:space-between;background:#ffffff;opacity:0"><div class="wd-row" style="align-items:center"><div style="width:28px;height:28px;border-radius:8px;align-items:center;justify-content:center;margin-right:8px;background:#f1f5f9"><i class="wd-ic" data-ic="m-peanut-outline" style="width:15px;height:15px;color:#0f172a;"></i></div><div style="flex:1"><div class="wd-row" style="align-items:center"><span class="wd-t" style="font-size:12px;font-weight:600;color:#0f172a">Almonds</span><i class="wd-ic" data-ic="i-chevron-down" style="width:10px;height:10px;color:#64748b;margin-left:3px"></i></div></div></div><div class="wd-row" style="align-items:center;gap:8px"><div style="flex:1"><span class="wd-t" style="font-size:12.5px;line-height:15px;font-weight:600;color:#0f172a">164<span style="font-size:9px;font-weight:400;color:#64748b"> cal</span></span><span class="wd-t" style="margin-top:1px;font-size:8.5px;color:#64748b">6P · 6C · 14F</span></div><div class="wd-row" style="width:58%;height:30px;border-radius:8px;border:1px solid #e2e8f0;overflow:hidden;background:#f8fafc"><div style="width:28px;align-items:center;justify-content:center"><i class="wd-ic" data-ic="i-remove" style="width:13px;height:13px;color:#0f172a;"></i></div><div class="wd-row" style="flex:1;border-left:1px solid #e2e8f0;border-right:1px solid #e2e8f0;align-items:center;justify-content:center;gap:4px;padding:0 5px;background:#ffffff"><span class="wd-t" style="font-size:11px;font-weight:600;color:#0f172a">1<span style="font-weight:400;"> oz</span></span><i class="wd-ic" data-ic="i-chevron-down" style="width:10px;height:10px;color:#64748b;"></i></div><div style="width:28px;align-items:center;justify-content:center"><i class="wd-ic" data-ic="i-add" style="width:13px;height:13px;color:#0f172a;"></i></div></div></div></div></div></div><div style="border-top:1px solid #e2e8f0;padding:10px 14px 9px;background:#ffffff"><div data-a="totals" style="overflow:hidden;height:0;opacity:0"><div class="wd-row" style="height:36px;align-items:center;gap:6px"><div style="flex:1"><span class="wd-t" style="font-size:14px;font-weight:600;color:#0f172a">294<span style="font-size:10px;font-weight:400;color:#64748b"> cal</span></span><span class="wd-t" style="margin-top:1px;font-size:9.5px;color:#64748b">14P · 19C · 19F</span></div><div data-a="logbtn" style="height:36px;min-width:102px;padding:0 11px;border-radius:10px;align-items:center;justify-content:center;overflow:hidden;background:#22c55e"><div data-a="ripple" style="position:absolute;width:36px;height:36px;border-radius:18px;opacity:0;background:#f8fafc"></div><span class="wd-t" style="font-size:12px;font-weight:600;color:#ffffff">Log 2 foods</span></div></div></div><div class="wd-row" style="align-items:center"><div style="width:33px;height:33px;border-radius:8px;border:1px solid #e2e8f0;align-items:center;justify-content:center;margin-right:6px;background:#f8fafc"><i class="wd-ic" data-ic="i-add" style="width:15px;height:15px;color:#0f172a;"></i></div><div style="flex:1;height:33px"><div data-a="ring" style="position:absolute;top:-3px;left:-3px;right:-3px;bottom:-3px;border-radius:11px;border:3px solid rgba(34,197,94,0.15);opacity:0"></div><div class="wd-row" data-a="field" style="flex:1;border-radius:8px;align-items:center;padding:0 4px 0 10px;border:1px solid #e2e8f0;background:#f8fafc"><div data-a="fieldbody" style="flex:1;flex-shrink:1;height:16px;justify-content:center;overflow:hidden"><div data-a="phA" style="position:absolute;left:0;right:0"><span class="wd-t" style="font-size:11px;line-height:16px;color:#94a3b8;white-space:nowrap">What did you eat?</span></div><div data-a="phB" style="position:absolute;left:0;right:0;opacity:0"><span class="wd-t" style="font-size:11px;line-height:16px;color:#94a3b8;white-space:nowrap">Add more</span></div><div class="wd-row" style="align-items:center;height:16px"><div data-a="typedclip" style="height:16px;overflow:hidden;width:0"><div data-a="typedshift"><span class="wd-t" style="font-size:11px;line-height:16px;color:#0f172a;width:240px;white-space:nowrap">Iced latte and almonds</span></div></div><div data-a="caret" style="width:1.5px;height:13px;margin-left:1px;border-radius:1px;opacity:0;background:#22c55e"></div></div><span data-a="measure" class="wd-t" style="position:absolute;left:0;opacity:0;font-size:11px;line-height:16px">Iced latte and almonds</span></div><div data-a="mic" style="width:25px;height:25px;align-items:center;justify-content:center"><i class="wd-ic" data-ic="i-mic-outline" style="width:14px;height:14px;color:#0f172a;"></i></div></div></div><div data-a="send" style="height:33px;overflow:hidden;align-items:flex-end;width:0;opacity:0"><div style="width:33px;height:33px;border-radius:8px;align-items:center;justify-content:center;background:#22c55e"><i class="wd-ic" data-ic="i-arrow-up" style="width:15px;height:15px;color:#ffffff;"></i></div></div></div><div class="wd-row" data-a="attrib" style="overflow:hidden;padding-top:5px;align-items:center;justify-content:center;gap:3px;height:16px"><i class="wd-ic" data-ic="i-nutrition-outline" style="width:8px;height:8px;color:#64748b;"></i><span class="wd-t" style="font-size:8px;color:#64748b">Powered by <span style="font-weight:600;">Nutritionix</span></span></div></div><div data-a="kbspace" style="height:0"></div><div data-a="kb" style="position:absolute;left:0;right:0;bottom:0;height:156px"><div style="flex:1;padding:6px 3px 0;gap:6px;background:#f1f5f9"><div class="wd-row" style="justify-content:center;gap:4px"><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">q</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">w</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">e</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">r</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">t</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">y</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">u</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">i</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">o</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">p</span></div></div><div class="wd-row" style="justify-content:center;gap:4px"><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">a</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">s</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">d</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">f</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">g</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">h</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">j</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">k</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">l</span></div></div><div class="wd-row" style="justify-content:center;gap:4px"><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:31.86px;background:#e2e8f0"><i class="wd-ic" data-ic="i-arrow-up-outline" style="width:11px;height:11px;color:#0f172a;"></i></div><div class="wd-row" style="gap:4px;margin:0 6px"><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">z</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">x</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">c</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">v</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">b</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">n</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:23.60px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">m</span></div></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:31.86px;background:#e2e8f0"><i class="wd-ic" data-ic="i-backspace-outline" style="width:11px;height:11px;color:#0f172a;"></i></div></div><div class="wd-row" style="justify-content:center;gap:4px"><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:51.92px;background:#e2e8f0"><span class="wd-t" style="font-size:10px;color:#0f172a">123</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:122.72px;background:#ffffff"><span class="wd-t" style="font-size:10px;color:#0f172a">space</span></div><div style="height:27px;border-radius:5px;align-items:center;justify-content:center;width:51.92px;background:#e2e8f0"><span class="wd-t" style="font-size:10px;color:#0f172a">return</span></div></div></div></div></div></div></div></div><div class="wd-island"></div></div><div class="wd-badge wd-b1" data-a="wd-b1" style="opacity:0"><div class="wd-row" style="align-items:center;padding:7px 12px 7px 7px;border-radius:14px;border:1px solid #e2e8f0;background:#ffffff;box-shadow:0 8px 16px rgba(0,0,0,.14)"><div style="width:28px;height:28px;border-radius:8px;overflow:hidden;margin-right:8px;"><img src="https://static.wixstatic.com/media/273a63_56ac2eb53faf43fab1903643b29c0bce~mv2.png" alt="" style="width:100%;height:100%;object-fit:cover"></div><span class="wd-t" style="font-size:13px;font-weight:700;color:#0f172a;white-space:nowrap">Oura synced</span></div></div><div class="wd-badge wd-b2" data-a="wd-b2" style="opacity:0"><div class="wd-row" style="align-items:center;padding:7px 12px 7px 7px;border-radius:14px;border:1px solid #e2e8f0;background:#ffffff;box-shadow:0 8px 16px rgba(0,0,0,.14)"><div style="width:28px;height:28px;border-radius:8px;overflow:hidden;margin-right:8px;background:#ffffff;border:1px solid rgba(15,23,42,0.14)"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABUCAYAAAAcaxDBAAAAAXNSR0IArs4c6QAAAPRlWElmTU0AKgAAAAgABwESAAMAAAABAAEAAAEaAAUAAAABAAAAYgEbAAUAAAABAAAAagEoAAMAAAABAAIAAAExAAIAAAAkAAAAcgEyAAIAAAAUAAAAlodpAAQAAAABAAAAqgAAAAAAAAJAAAAAAQAAAkAAAAABQWRvYmUgUGhvdG9zaG9wIENDIDIwMTUgKE1hY2ludG9zaCkAMjAyMDowNToyNyAxNjoyODozNAAABJAEAAIAAAAUAAAA4KABAAMAAAABAAEAAKACAAQAAAABAAAAVKADAAQAAAABAAAAVAAAAAAyMDE3OjA5OjExIDE0OjU1OjIzAG+wUWoAAAAJcEhZcwAAWJUAAFiVAdltN9MAAAPPaVRYdFhNTDpjb20uYWRvYmUueG1wAAAAAAA8eDp4bXBtZXRhIHhtbG5zOng9ImFkb2JlOm5zOm1ldGEvIiB4OnhtcHRrPSJYTVAgQ29yZSA2LjAuMCI+CiAgIDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+CiAgICAgIDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiCiAgICAgICAgICAgIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIKICAgICAgICAgICAgeG1sbnM6ZXhpZj0iaHR0cDovL25zLmFkb2JlLmNvbS9leGlmLzEuMC8iCiAgICAgICAgICAgIHhtbG5zOnRpZmY9Imh0dHA6Ly9ucy5hZG9iZS5jb20vdGlmZi8xLjAvIj4KICAgICAgICAgPHhtcDpDcmVhdG9yVG9vbD5BZG9iZSBQaG90b3Nob3AgQ0MgMjAxNSAoTWFjaW50b3NoKTwveG1wOkNyZWF0b3JUb29sPgogICAgICAgICA8eG1wOk1vZGlmeURhdGU+MjAyMC0wNS0yN1QxNjoyODozNDwveG1wOk1vZGlmeURhdGU+CiAgICAgICAgIDx4bXA6Q3JlYXRlRGF0ZT4yMDE3LTA5LTExVDE0OjU1OjIzPC94bXA6Q3JlYXRlRGF0ZT4KICAgICAgICAgPGV4aWY6UGl4ZWxYRGltZW5zaW9uPjE5MjA8L2V4aWY6UGl4ZWxYRGltZW5zaW9uPgogICAgICAgICA8ZXhpZjpDb2xvclNwYWNlPjE8L2V4aWY6Q29sb3JTcGFjZT4KICAgICAgICAgPGV4aWY6UGl4ZWxZRGltZW5zaW9uPjE5MjA8L2V4aWY6UGl4ZWxZRGltZW5zaW9uPgogICAgICAgICA8dGlmZjpSZXNvbHV0aW9uVW5pdD4yPC90aWZmOlJlc29sdXRpb25Vbml0PgogICAgICAgICA8dGlmZjpYUmVzb2x1dGlvbj41NzY8L3RpZmY6WFJlc29sdXRpb24+CiAgICAgICAgIDx0aWZmOllSZXNvbHV0aW9uPjU3NjwvdGlmZjpZUmVzb2x1dGlvbj4KICAgICAgICAgPHRpZmY6T3JpZW50YXRpb24+MTwvdGlmZjpPcmllbnRhdGlvbj4KICAgICAgPC9yZGY6RGVzY3JpcHRpb24+CiAgIDwvcmRmOlJERj4KPC94OnhtcG1ldGE+CnsHNsQAAAiESURBVHgB7Z1pbBVVFMfPg0JZXVAq4IKIK7iCKIJLRKOC+0KMa+ICVBM1GMGISyKaqIkx6gdQCXzwg0uM0eAHJC5VBESWGBBUcENT1gpUEEuBtv7+Mx0er31t35s37UzhnuT0zZu597w7v3funXPPnXlNWQFSV1fXi+r90L5oCXo4ehg6Cj0X7YkmUXbQqKXol2glug3djG5A16dSqa28hpJUPrUAWET54eho9EL0ZPRIVPsPBNnLSfyNrkHno3PQRQDW/pwkJ6CALMba7Wgpel5Olg+cQos5lTfQdwBb3dJptQgUmBdj5CVUnnkwyyJO/nGgzmsOQoemDgIyhT7B8bnowQ5TmMRgrpiIjXZkk6wHqNCZwtPQ+7JVcvtsJgwexFt3N2TRCCgw5bUz0HsbFnbvMwjM4t04oNbuvzdbl59CAQdzf0rZt8VIrDIkw0Pxzks5qjGzU0Yp96YpAns4cCVeWhYU2AcUmN3YuRA9KzjoXnMisJxSI4D6n0rv3+Xv5r2DKSr5iZiJnSeeh+KdCtyXoGf4u93fPAn8QPlheGl14KGa/ZyepxFXPE1A7LwZZABUc/N942m6nNvKkYDYiaEV0d31ZqTeJEoqdpqt3GT2G4mfLYz31eQnOtDUnoxORx9iNqiE1Ax5maLAJ7K0XvVk49ctpDz2s9GDeUtg45TezdvIYraJXSPFUtNLpdx+RPs0UbBtd2+rMptNc779y2z7Lv+zBTKl773OTGF0Ha8CeTxNv/Y0Rq9jM9tYSb1PsLHwT7N/GtqgaC31ZaNjvY1rTjU7/7hMG/m/20iVQQKq/v89Gn8KbjUpyTfJQazfbta5o++RTZ0YPGxvjQ961InkwoaYdeEUVnFes0gQrcvVhvcNmV12ktldQ4nA+dxwohTfOYJ4DJoMmC+Xme0kQyaYckWda3PinTuF5v7El7DNbCBDwOdrzKqIt/OywbfzKR5dxdS8dITvuc19bvZjHkv9Kcl+vA33Vv5nNn2e2Q7GTXlIXc75XL+RSuWsWm+2otwH2ZHhIV8bxdT5ajXrDz3Mbjw77MmXCKiWLOKVD5aZlXPhUJetzRNm0HKGQ2+aUscwoOEgjHSi4seMfkMYk/sfEcbCoWrG8WFqRlbnL0DO+xnP5GQEU54Vlxpfxr/0ltm6pISSAfJQL34KVT2KSt/QzdTVu5CPCetZUbQjsFFEI5b9blbBOl7vnsHeXF9HC+iAXEtHXk7hy4q1dFU8o6ULUOQf3oxBhV0/rwMo4VR+4nmo5vHxyHa61ya6fEpAE0S0hihhLeHXRXkDLZaHxic78YQqoGrs9AL3+JqS8cm1AN1KHBtC4gUqr6wh9qvFQ5MGtCZctBEvUF2IOjKOVuMRiQLKl9yNtoWQeIEe0p1kB1H5drqX5tVJEfWaPuHC83iBFuMFxzJdXFuOh4bziFb5DhQ6DewXynS8QNXks080K/uObAInkQSpYVw/ilnSCe0V6LDBfo6ziqSI0nRxSzXtGHKBWfeuoVoSv4f2I8E7lHjv84XMlpTliFHUSTTyXAHQkBI/UDX8psvJ9CzwQ6i4VmLUOaq5GI0grzqYYSikJAPomXjoyHPMvphvVhzfxM0L4e64vqAQLhlA5Q333cqtraxk79JYGkMItYtZ2/VXcZEcFNI3/WrJAXpCf24XuNnstbfMunYp6KTyrqyllD6Eb+PvzLtqwwrJAaqW3Q7QJcvMFhBGdWmjrq/FujpCpUdLWbsAaoGiRbqEBID1Z7J+o9mEh8jgs6TRuQ2C/SpWWUvv527PcQWi9KsnD6jateIHs4cm+lPSolaEqkzXDVyEnn2aqW/o1c6MLyKZQNXERXT7xyb7UDu1AlR55tVjzJ6bGunwklyggrp0qdmkSTxBxHq9wqkoRifZqOaKfvNYs6efijxMSzZQQV292mzyYyxJsPbeNdx0UGY8qeFqrrn6+AlmDz/SKuFZ8oGKREWF2TNPMj2dS/ckpEqFiFN3E9/2YNFtCuPlTbf4gFvhb/sAqhPfQxJ62utmb03nFhyy6YoAcopPKKTxcvAZZlNfIHBnRtaK0n6ABhC+/tLs+We4K+8XvJUhoLlMv8BrzBx7G2PxFG7p4OayVpb2B1RAKrhIvfKi2Yfv+aulnRtkqbRWpankgIGAZKgYc10rY0ybb59Ag/aXfWb2KmCXc6eH4khpMFaOvYNgnVi2d0lQuk1e2zdQIVJw/tH7Zu++TXi1kazVJWb3lPK0QOgbvgoC3/6BBqe/h1zmjh1mvY4I9sTyeuAAjQVf4w8NEdA1NuL2pAk4oGkWkWw5oJFgTBtxQNMsItlyQCPBmDbigKZZRLLlgEaCMW3EAU2ziGTLAY0EY9qIA5pmEcmWAxoJxrQRAWVtwElEBLxfdPgjImPOjNkf8tA5jkRkBOYI6NrIzDlDnodWOg6REfhHHsqKl5OICGwW0HKU9VYnBRIQw3IBXYf+XaAxV91nuE5ANYaucUQKJiCGlR34eTFurbAFBZtzBhaIpTxUolhUYJ2EIyB2XjwfAF3MjpXhbLla9ezE0P+5S/2qINvTtMNJKALT6hmmH1vj2YVumOL5QPcbonkiXU75xj/ICmFuEjLurrI9eRo8mIuL1cR6dh6HYAz13nCgjI2p3hv3JxcCU+uZ7Svb6Hlqur4gz0Dv3VfKbWQjMIudLf/sOsS5W9UeQGdms+L2eQTE5oF6VhlIMrp8cISC3Bto49ApKLcCO6knIBZiIs8Uo0bSqMs3LMEQcDH7XkKHNzx2kL1fxPm2+M9VWgQqaEDlqSv373/wyhbX33ICKqgSwOrpZXnqaPRC9GRUj/Am66lmGhRSlIJT5m0NOh/VdDL6f1CF0awC4F4c6If2RfV0gJ5b0Q8eXYYORXnSKpHCveO2DP0CVbZtG6pE+wa0oH+h9j+LRYzsrLUvZAAAAABJRU5ErkJggg==" alt="" style="width:100%;height:100%;object-fit:cover"></div><span class="wd-t" style="font-size:13px;font-weight:700;color:#0f172a;white-space:nowrap">Apple Health synced</span></div></div></div></div>
              <p class="patent-notice">Patent Pending Technology</p>
              <a href="#kygo-insights-steps" class="cta-secondary" data-track-position="hero">
                See how it works
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

}
customElements.define('kygo-hero-section', KygoHeroSection);


/* ========================================
   2. KYGO SOCIAL PROOF SECTION (dark navy stats band)
   Tag: kygo-social-proof-section
======================================== */
class KygoSocialProofSection extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._settings = {};
  }
  connectedCallback() {
    this._parseWixAttributes();
    this.render();
    __seo(this, 'Kygo Health: Trusted by health-conscious individuals tracking how nutrition impacts sleep quality, heart rate variability, energy levels, and recovery. Users discover personal patterns like which foods improve deep sleep or raise resting heart rate within their first two weeks.');
  }
  _parseWixAttributes() {
    try {
      const wixsettings = this.getAttribute('wixsettings');
      if (wixsettings) this._settings = JSON.parse(wixsettings);
    } catch (e) {}
  }
  static get observedAttributes() { return ['wixsettings']; }
  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    this._parseWixAttributes();
    this.render();
  }
  _getSetting(key, fallback) {
    return this._settings[key] || this.getAttribute(key) || fallback;
  }
  render() {
    const stat1Number = this._getSetting('stat1-number', '5M+');
    const stat1Label = this._getSetting('stat1-label', 'Foods in Database');
    const stat2Number = this._getSetting('stat2-number', '1000s');
    const stat2Label = this._getSetting('stat2-label', 'Possible Correlations');
    const stat3Number = this._getSetting('stat3-number', '2 min');
    const stat3Label = this._getSetting('stat3-label', 'Setup Time');
    this.shadowRoot.innerHTML = `
      <style>
        :host{--dark:#0F172A;--green:#22C55E;--gray-400:#94A3B8;display:block;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;-webkit-font-smoothing:antialiased}
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        .social-proof{background:var(--dark);padding:24px 0}
        .container{max-width:1200px;margin:0 auto;padding:0 20px}
        .social-proof-inner{display:flex;flex-direction:column;align-items:center;gap:20px}
        .stats-bar{display:flex;justify-content:center;gap:24px;flex-wrap:wrap}
        .stat-item{text-align:center;min-width:80px;opacity:0;animation:fadeInUp 0.5s ease-out forwards}
        .stat-item:nth-child(1){animation-delay:0.1s}
        .stat-item:nth-child(2){animation-delay:0.2s}
        .stat-item:nth-child(3){animation-delay:0.3s}
        @keyframes fadeInUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        .stat-number{font-family:'Space Grotesk',-apple-system,sans-serif;font-size:22px;font-weight:700;color:var(--green);line-height:1.2}
        .stat-label{font-size:11px;color:var(--gray-400);margin-top:2px;line-height:1.3}
        .device-logos{display:flex;gap:12px;align-items:center;flex-wrap:wrap;justify-content:center;opacity:0;animation:fadeInUp 0.5s ease-out 0.4s forwards}
        .device-logos-label{color:var(--gray-400);font-size:11px}
        .device-logo-item{width:32px;height:32px;background:rgba(255,255,255,0.08);border-radius:8px;display:flex;align-items:center;justify-content:center;transition:all 0.2s;cursor:pointer;overflow:hidden}
        .device-logo-item:hover{background:rgba(255,255,255,0.15);transform:scale(1.08)}
        .device-logo-item img{width:20px;height:20px;object-fit:contain;border-radius:4px;opacity:0.7;transition:opacity 0.2s}
        .device-logo-item:hover img{opacity:1}
        /* Mobile: hide the "Works with" logo row so the band stays compact */
        @media(max-width:767px){.device-logos{display:none}}
        @media(min-width:768px){
          .social-proof{padding:28px 0}
          .social-proof-inner{flex-direction:row;justify-content:space-between}
          .stats-bar{gap:48px}
          .stat-number{font-size:26px}
          .stat-label{font-size:12px}
          .device-logos{gap:16px}
          .device-logo-item{width:36px;height:36px}
          .device-logo-item img{width:22px;height:22px;border-radius:5px}
        }
        /* 8 logos: tighten the row on tablets / small laptops so it never splits */
        @media(min-width:768px) and (max-width:1023px){
          .stats-bar{gap:28px}
          .device-logos{gap:10px;flex-wrap:nowrap;flex-shrink:0}
          .device-logo-item{width:32px;height:32px}
        }
      </style>
      <section class="social-proof">
        <div class="container">
          <div class="social-proof-inner">
            <div class="stats-bar">
              <div class="stat-item"><div class="stat-number">${stat1Number}</div><div class="stat-label">${stat1Label}</div></div>
              <div class="stat-item"><div class="stat-number">${stat2Number}</div><div class="stat-label">${stat2Label}</div></div>
              <div class="stat-item"><div class="stat-number">${stat3Number}</div><div class="stat-label">${stat3Label}</div></div>
            </div>
            <div class="device-logos">
              <span class="device-logos-label">Works with:</span>
              <div class="device-logo-item" title="Oura Ring"><img src="https://static.wixstatic.com/media/273a63_56ac2eb53faf43fab1903643b29c0bce~mv2.png" alt="Oura Ring"></div>
              <div class="device-logo-item" title="Apple Health"><img src="https://static.wixstatic.com/media/273a63_1a1ba0e735ea4d4d865c04f7c9540e69~mv2.png" alt="Apple Health"></div>
              <div class="device-logo-item" title="Fitbit"><img src="https://static.wixstatic.com/media/273a63_c451e954ff8740338204915f904d8798~mv2.png" alt="Fitbit"></div>
              <div class="device-logo-item" title="Garmin"><img src="https://static.wixstatic.com/media/273a63_0a60d1d6c15b421e9f0eca5c4c9e592b~mv2.png" alt="Garmin"></div>
              <div class="device-logo-item" title="WHOOP"><img src="https://static.wixstatic.com/media/273a63_874a026381ad469698b84e11a2736609~mv2.png" alt="WHOOP"></div>
              <div class="device-logo-item" title="Polar"><img src="https://static.wixstatic.com/media/273a63_e7e3c05ed0bc4cec8f456cd7f995e70b~mv2.png" alt="Polar"></div>
              <div class="device-logo-item" title="Google Health"><img src="https://static.wixstatic.com/media/273a63_3f4fd0ee0a0d42dd9eecbeba00b8493e~mv2.png" alt="Google Health"></div>
              <div class="device-logo-item" title="Health Connect"><img src="https://static.wixstatic.com/media/273a63_0c0e48cc065d4ee3bf506f6d47440518~mv2.png" alt="Health Connect"></div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('kygo-social-proof-section', KygoSocialProofSection);



/* ========================================
   3. KYGO PROBLEM SECTION (Why Kygo)
   Tag: kygo-problem-section
======================================== */
class KygoProblemSection extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._settings = {};
    this._observer = null;
  }
  connectedCallback() {
    this._parseWixAttributes();
    this.render();
    this._setupScrollAnimations();
    __seo(this, 'Stop guessing how food affects your body. Kygo Health uses AI to connect your nutrition data with wearable health metrics including sleep stages, HRV, resting heart rate, blood oxygen, skin temperature, and respiratory rate. The app identifies statistically significant correlations between specific foods and health outcomes, for example, showing that high-glycemic meals before bed reduce your deep sleep by a measurable percentage.');
  }
  disconnectedCallback() {
    if (this._observer) this._observer.disconnect();
  }
  _parseWixAttributes() {
    try {
      const wixsettings = this.getAttribute('wixsettings');
      if (wixsettings) this._settings = JSON.parse(wixsettings);
    } catch (e) {}
  }
  static get observedAttributes() { return ['wixsettings', 'eyebrow', 'headline', 'subheadline']; }
  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    this._parseWixAttributes();
    this.render();
    this._setupScrollAnimations();
  }
  _getSetting(key, fallback) {
    return this._settings[key] || this.getAttribute(key) || fallback;
  }
  _setupScrollAnimations() {
    if (this._observer) this._observer.disconnect();
    requestAnimationFrame(() => {
      const root = this.shadowRoot.querySelector('.why-section');
      if (!root) return;
      this._observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            this._observer.unobserve(entry.target);
          }
        });
      }, { root: null, rootMargin: '0px 0px -50px 0px', threshold: 0.1 });
      this._observer.observe(root);
    });
  }
  render() {
    const eyebrow = this._getSetting('eyebrow', 'Why Kygo');
    const headline = this._getSetting('headline', "There's a better way to understand your health");
    const subheadline = this._getSetting('subheadline', "Your wearable shows what's happening. We show you why.");
    const oldWay = [
      'You log for months and learn nothing',
      'Your score drops and you never find out why',
      'You cut foods that were never the problem',
      'Logging takes so long you quit by week two'
    ];
    const kygoWay = [
      'Answers start showing up in 4 days',
      'See what moved your HRV, and by how much',
      "Stop cutting foods that don't affect you",
      'Photo, voice or chat, all under 10 seconds a meal'
    ];
    const xIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
    const checkIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
    // Row/badge stagger: old-way rows start at 0.24s, Kygo-way rows at 0.32s; +70ms per index; badge lands +80ms behind its row.
    const rows = (items, baseDelay, iconHtml) => items.map((text, i) => {
      const rowDelay = (baseDelay + i * 0.07).toFixed(2);
      const popDelay = (baseDelay + i * 0.07 + 0.08).toFixed(2);
      return `
              <div class="why-row" style="--row-delay:${rowDelay}s">
                <span class="why-badge" style="--pop-delay:${popDelay}s">${iconHtml}</span>
                <span class="why-item-text">${text}</span>
              </div>`;
    }).join('');
    this.shadowRoot.innerHTML = `
      <style>
        :host{--dark:#0F172A;--navy:#0F172A;--green:#22C55E;--green-dark:#16A34A;--slate-600:#475569;--slate-500:#64748B;--gray-100:#F1F5F9;--gray-200:#E2E8F0;--gray-400:#94A3B8;display:block;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;-webkit-font-smoothing:antialiased;line-height:1.6}
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        h2{font-family:'Space Grotesk',-apple-system,sans-serif;font-weight:700;line-height:1.08}
        .why-section{padding:clamp(56px,7vw,92px) 20px;background:#fff}
        .container{max-width:1180px;margin:0 auto}
        .why-header{text-align:center;max-width:660px;margin:0 auto 48px}
        .why-eyebrow{font-weight:700;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#15803D;margin-bottom:12px}
        .why-header h2{font-size:clamp(28px,3.8vw,40px);letter-spacing:-0.03em;color:var(--navy);margin-bottom:14px}
        .why-header p{font-size:clamp(16px,2.2vw,18px);color:var(--slate-600)}
        .why-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:22px}
        .why-card{border-radius:20px;padding:30px 26px}
        .why-card.old-way{background:#F1F5F9;border:1px solid #E2E8F0}
        .why-card.kygo-way{position:relative;background:#fff;border:2px solid var(--green);box-shadow:0 16px 40px -22px rgba(34,197,94,.4);transition:transform .25s ease-out,box-shadow .25s ease-out}
        .why-card-label{font-family:'Space Grotesk',-apple-system,sans-serif;font-weight:700;font-size:12px;letter-spacing:1px;text-transform:uppercase;margin-bottom:18px}
        .why-card.old-way .why-card-label{color:var(--slate-600)}
        .why-card.kygo-way .why-card-label{color:#15803D}
        .why-rows{display:flex;flex-direction:column;gap:14px}
        .why-row{display:flex;align-items:flex-start;gap:12px}
        .why-badge{width:24px;height:24px;flex-shrink:0;border-radius:99px;display:flex;align-items:center;justify-content:center}
        .why-badge svg{width:13px;height:13px}
        .why-card.old-way .why-badge{background:#D5DDE7}
        .why-card.kygo-way .why-badge{background:rgba(34,197,94,.14)}
        .why-item-text{font-size:15.5px;font-weight:500}
        .why-card.old-way .why-item-text{color:var(--slate-600)}
        .why-card.kygo-way .why-item-text{color:var(--dark)}

        /* Entry animations — gated on .visible so they fire when the section scrolls into view */
        @keyframes hiwUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes hiwRow{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes hiwPop{from{opacity:0;transform:scale(.55)}to{opacity:1;transform:scale(1)}}
        .why-eyebrow,.why-header h2,.why-header p,.why-card,.why-row,.why-badge{opacity:0}
        .why-section.visible .why-eyebrow{animation:hiwUp .6s ease-out 0s both}
        .why-section.visible .why-header h2{animation:hiwUp .6s ease-out .06s both}
        .why-section.visible .why-header p{animation:hiwUp .6s ease-out .12s both}
        .why-section.visible .why-card.old-way{animation:hiwUp .6s ease-out .18s both}
        .why-section.visible .why-card.kygo-way{animation:hiwUp .6s ease-out .26s both}
        .why-section.visible .why-row{animation:hiwRow .5s ease-out var(--row-delay) both}
        .why-section.visible .why-badge{animation:hiwPop .42s ease-out var(--pop-delay) both}
        .why-card.kygo-way:hover{transform:translateY(-4px);box-shadow:0 22px 48px -20px rgba(34,197,94,.45)}

        @media(prefers-reduced-motion:reduce){
          .why-eyebrow,.why-header h2,.why-header p,.why-card,.why-row,.why-badge{opacity:1!important;animation:none!important}
          .why-card.kygo-way:hover{transform:none}
        }
      </style>
      <section class="why-section">
        <div class="container">
          <div class="why-header">
            <div class="why-eyebrow">${eyebrow}</div>
            <h2>${headline}</h2>
            <p>${subheadline}</p>
          </div>
          <div class="why-grid">
            <div class="why-card old-way">
              <div class="why-card-label">The old way</div>
              <div class="why-rows">${rows(oldWay, 0.24, xIcon)}
              </div>
            </div>
            <div class="why-card kygo-way">
              <div class="why-card-label">The Kygo way</div>
              <div class="why-rows">${rows(kygoWay, 0.32, checkIcon)}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('kygo-problem-section', KygoProblemSection);


/* ========================================
   4. KYGO INSIGHTS STEPS (How it works — 3-step block)
   Tag: kygo-insights-steps
======================================== */
class KygoInsightsSteps extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.animationObserver = null;
  }
  connectedCallback() {
    __ensureKygoCta();
    this.render();
    this.setupAnimations();
    __seo(this, 'How Kygo works: Step 1: Log your food with AI photo scanning. Step 2: Sync your wearable data automatically. Step 3: Discover how food affects your sleep, HRV, energy, and recovery.');
  }
  disconnectedCallback() {
    if (this.animationObserver) this.animationObserver.disconnect();
  }
  getWearableIcons() {
    // Real Wix-hosted Kygo brand logos (connect-wearable rows). Keep in sync
    // with docs/assets-and-urls.md so the homepage matches the rest of the site.
    return {
      oura: 'https://static.wixstatic.com/media/273a63_56ac2eb53faf43fab1903643b29c0bce~mv2.png',
      garmin: 'https://static.wixstatic.com/media/273a63_0a60d1d6c15b421e9f0eca5c4c9e592b~mv2.png',
      fitbit: 'https://static.wixstatic.com/media/273a63_c451e954ff8740338204915f904d8798~mv2.png',
      apple: 'https://static.wixstatic.com/media/273a63_1a1ba0e735ea4d4d865c04f7c9540e69~mv2.png',
      whoop: 'https://static.wixstatic.com/media/273a63_874a026381ad469698b84e11a2736609~mv2.png',
      polar: 'https://static.wixstatic.com/media/273a63_e7e3c05ed0bc4cec8f456cd7f995e70b~mv2.png',
      google: 'https://static.wixstatic.com/media/273a63_3f4fd0ee0a0d42dd9eecbeba00b8493e~mv2.png',
      health: 'https://static.wixstatic.com/media/273a63_0c0e48cc065d4ee3bf506f6d47440518~mv2.png'
    };
  }
  render() {
    const icons = this.getWearableIcons();
    this.shadowRoot.innerHTML = `
      <style>
        :host{--dark:#0F172A;--green:#22C55E;--green-dark:#16A34A;--navy:#0F172A;--navy-deep:#0F172A;--canvas:#F1F5F9;--slate-100:#F1F5F9;--border:#E2E8F0;--body:#475569;--label:#475569;display:block;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;color:var(--dark);line-height:1.6;-webkit-font-smoothing:antialiased}
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        @keyframes hiwUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes hiwPop{from{opacity:0;transform:translateY(10px) scale(.96)}to{opacity:1;transform:none}}
        .insights-section{padding:clamp(56px,7vw,92px) 20px;background:var(--canvas)}
        .container{max-width:1180px;margin:0 auto}
        .section-header{text-align:center;max-width:640px;margin:0 auto 48px}
        .kicker{font-weight:700;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#15803D;margin-bottom:12px}
        .section-header h2{font-family:'Space Grotesk',-apple-system,sans-serif;font-weight:700;font-size:clamp(28px,3.8vw,40px);line-height:1.08;letter-spacing:-0.03em;color:var(--dark);margin-bottom:14px}
        .section-subtitle{font-size:clamp(16px,2.2vw,18px);color:var(--body)}
        .steps-container{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px}
        .step-card{position:relative;overflow:hidden;display:flex;flex-direction:column;background:#fff;border:2px solid var(--border);border-radius:20px;padding:28px 24px;box-shadow:0 4px 12px rgba(15,23,42,.04);transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease}
        .step-card:hover{transform:translateY(-5px);border-color:var(--green);box-shadow:0 18px 40px -22px rgba(15,23,42,.4)}
        .ghost-num{position:absolute;top:10px;right:18px;font-family:'Space Grotesk',-apple-system,sans-serif;font-weight:700;font-size:66px;line-height:1;color:#E2E8F0;pointer-events:none;user-select:none}
        .step-icon{position:relative;width:46px;height:46px;border-radius:13px;background:#22C55E;display:flex;align-items:center;justify-content:center;margin-bottom:16px;box-shadow:0 8px 16px -8px rgba(34,197,94,.7)}
        .step-icon svg{width:23px;height:23px}
        .step-card h3{font-family:'Space Grotesk',-apple-system,sans-serif;font-weight:700;font-size:21px;color:var(--dark);margin-bottom:8px;line-height:1.2}
        .step-card p{font-size:15px;color:var(--body);margin-bottom:20px}
        .hfoot{margin-top:auto;padding-top:18px;border-top:1px solid var(--slate-100)}
        .hfoot-methods{display:flex;justify-content:center;gap:10px}
        .hfoot-devices{display:flex;flex-wrap:nowrap;align-items:flex-start;justify-content:center;gap:5px}
        .hfoot-results{display:flex;align-items:center;gap:8px;min-height:82px}
        .chip{display:flex;flex-direction:column;align-items:center;gap:6px;transition:transform .18s ease}
        .chip:hover{transform:translateY(-3px)}
        .chip-tile{width:34px;height:34px;flex-shrink:0;border-radius:11px;border:1px solid var(--border);background:var(--canvas);display:flex;align-items:center;justify-content:center}
        .chip-tile svg{width:19px;height:19px}
        .chip-tile.device{overflow:hidden;background:#fff;padding:0}
        .chip-tile.device img{width:100%;height:100%;object-fit:cover;border-radius:10px}
        .chip-label{font-size:9px;font-weight:600;color:var(--label);white-space:nowrap}
        /* 8 device chips: the step cards get narrow at some widths (3-up grid on
           small laptops, 2-up on tablets, 1-up on phones), so scale the tiles down
           where the card can't hold the row — the strip always stays on a single line. */
        @media(max-width:1199px){.hfoot-devices{gap:4px}.chip-tile{width:29px;height:29px}.chip-label{font-size:8px}}
        @media(max-width:979px){.hfoot-devices{gap:4px}.chip-tile{width:34px;height:34px}.chip-label{font-size:9px}}
        /* one card per row below 768 so the 8-chip strip has the full width */
        @media(max-width:767px){.steps-container{grid-template-columns:1fr}.hfoot-devices{gap:6px}.chip-tile{width:40px;height:40px}.chip-label{font-size:10px}}
        @media(max-width:449px){.hfoot-devices{gap:4px}.chip-tile{width:36px;height:36px}.chip-label{font-size:9.5px}}
        @media(max-width:403px){.hfoot-devices{gap:3px}.chip-tile{width:30px;height:30px}.chip-label{font-size:8px}}
        .result-pill{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;border-radius:12px;padding:8px 11px;line-height:1.25}
        .result-pill.good{background:#F0FDF4;border:1px solid #BBF7D0}
        .result-pill.bad{background:#FEF2F2;border:1px solid #FECACA}
        .result-line{font-size:12.5px;font-weight:600;color:var(--label);white-space:nowrap}
        .result-line .arrow{font-weight:700}
        .result-pill.good .arrow{color:var(--green-dark)}
        .result-pill.bad .arrow{color:#EF4444}
        .result-stat{font-family:'Space Grotesk',-apple-system,sans-serif;font-size:11.5px;font-weight:700}
        .result-pill.good .result-stat{color:#15803D}
        .result-pill.bad .result-stat{color:#B91C1C}
        .steps-cta{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:40px}
        .cta-primary{display:inline-flex;align-items:center;gap:9px;background:var(--green);color:#0F172A;font-weight:600;font-size:16px;padding:15px 26px;border-radius:12px;white-space:nowrap;text-decoration:none;box-shadow:0 10px 24px -8px rgba(34,197,94,.5);transition:transform .2s ease,background .2s ease,box-shadow .2s ease;cursor:pointer;border:none;font-family:inherit}
        .cta-primary:hover{background:var(--green-dark);transform:translateY(-2px);box-shadow:0 14px 30px -10px rgba(34,197,94,.6)}
        .cta-primary svg{width:20px;height:20px;flex-shrink:0}
        .cta-android{display:inline-flex;align-items:center;gap:9px;background:var(--navy);color:#fff;font-weight:600;font-size:16px;padding:15px 26px;border-radius:12px;white-space:nowrap;text-decoration:none;transition:transform .2s ease,background .2s ease,box-shadow .2s ease;cursor:pointer;border:none;font-family:inherit}
        .cta-android:hover{background:var(--navy-deep);transform:translateY(-2px)}
        .cta-android svg{width:20px;height:20px;flex-shrink:0}
        /* Entrance animations, gated on .reveal so they play when scrolled into view */
        .reveal .kicker{animation:hiwUp .6s ease-out both}
        .reveal .section-header h2{animation:hiwUp .6s ease-out .06s both}
        .reveal .section-subtitle{animation:hiwUp .6s ease-out .12s both}
        .reveal .step-card:nth-child(1){animation:hiwUp .6s ease-out .16s both}
        .reveal .step-card:nth-child(2){animation:hiwUp .6s ease-out .24s both}
        .reveal .step-card:nth-child(3){animation:hiwUp .6s ease-out .32s both}
        .reveal .hfoot .chip,.reveal .hfoot .result-pill{animation:hiwPop .5s ease-out both}
        .reveal .hfoot .chip:nth-child(1),.reveal .hfoot .result-pill:nth-child(1){animation-delay:.30s}
        .reveal .hfoot .chip:nth-child(2),.reveal .hfoot .result-pill:nth-child(2){animation-delay:.38s}
        .reveal .hfoot .chip:nth-child(3){animation-delay:.46s}
        .reveal .hfoot .chip:nth-child(4){animation-delay:.54s}
        .reveal .hfoot .chip:nth-child(5){animation-delay:.62s}
        @media(max-width:480px){
          /* Stack the store buttons and give them a single, consistent width */
          .steps-cta{flex-direction:column;align-items:center}
          .cta-primary,.cta-android{width:100%;max-width:320px;justify-content:center}
          /* Keep the result pills to a single line on small screens */
          .result-pill{padding:8px 8px}
          .result-line{font-size:11px}
        }
        @media(max-width:360px){
          .step-card{padding:24px 18px}
          .hfoot-devices{gap:2px}
          .chip-tile{width:28px;height:28px}
          .chip-label{font-size:7.5px}
          .result-line{font-size:10.5px}
        }
        @media(prefers-reduced-motion:reduce){*{animation:none !important}}
      </style>
      <section class="insights-section">
        <div class="container">
          <div class="section-header">
            <div class="kicker">How it works</div>
            <h2>From first meal to real answers</h2>
            <p class="section-subtitle">Three steps. Your first patterns on day 4. Findings you can actually act on.</p>
          </div>
          <div class="steps-container">
            <div class="step-card" data-step="1">
              <span class="ghost-num" aria-hidden="true">01</span>
              <span class="step-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></span>
              <h3>Log your food</h3>
              <p>Photo, voice, barcode, or text. Logging takes seconds and Kygo does the counting so you don't have to.</p>
              <div class="hfoot hfoot-methods">
                <span class="chip">
                  <span class="chip-tile"><svg viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></span>
                  <span class="chip-label">Photo</span>
                </span>
                <span class="chip">
                  <span class="chip-tile"><svg viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4"/></svg></span>
                  <span class="chip-label">Voice</span>
                </span>
                <span class="chip">
                  <span class="chip-tile"><svg viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2"><path d="M3 5v14M7 5v14M11 5v14M15 5v14M19 5v14"/></svg></span>
                  <span class="chip-label">Barcode</span>
                </span>
                <span class="chip">
                  <span class="chip-tile"><svg viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>
                  <span class="chip-label">Chat</span>
                </span>
              </div>
            </div>
            <div class="step-card" data-step="2">
              <span class="ghost-num" aria-hidden="true">02</span>
              <span class="step-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="2"><circle cx="12" cy="12" r="5.5"/><path d="M12 9.5V12l1.6 1.2"/><path d="M8.6 6.6 8 3.4A1 1 0 0 1 9 2.2h6a1 1 0 0 1 1 1.2l-.6 3.2"/><path d="m8.6 17.4-.6 3.2a1 1 0 0 0 1 1.2h6a1 1 0 0 0 1-1.2l-.6-3.2"/></svg></span>
              <h3>Connect your wearable</h3>
              <p>One device or several, we sync them all, then prioritize the most accurate source for each metric automatically.</p>
              <div class="hfoot hfoot-devices">
                <span class="chip">
                  <span class="chip-tile device"><img src="${icons.oura}" alt="Oura" loading="lazy"/></span>
                  <span class="chip-label">Oura</span>
                </span>
                <span class="chip">
                  <span class="chip-tile device"><img src="${icons.garmin}" alt="Garmin" loading="lazy"/></span>
                  <span class="chip-label">Garmin</span>
                </span>
                <span class="chip">
                  <span class="chip-tile device"><img src="${icons.fitbit}" alt="Fitbit" loading="lazy"/></span>
                  <span class="chip-label">Fitbit</span>
                </span>
                <span class="chip">
                  <span class="chip-tile device" style="background:#000"><img src="${icons.whoop}" alt="WHOOP" loading="lazy"/></span>
                  <span class="chip-label">WHOOP</span>
                </span>
                <span class="chip">
                  <span class="chip-tile device"><img src="${icons.polar}" alt="Polar" loading="lazy"/></span>
                  <span class="chip-label">Polar</span>
                </span>
                <span class="chip">
                  <span class="chip-tile device"><img src="${icons.apple}" alt="Apple Health" loading="lazy"/></span>
                  <span class="chip-label">Apple</span>
                </span>
                <span class="chip">
                  <span class="chip-tile device"><img src="${icons.google}" alt="Google Health" loading="lazy"/></span>
                  <span class="chip-label">Google</span>
                </span>
                <span class="chip">
                  <span class="chip-tile device"><img src="${icons.health}" alt="Health Connect" loading="lazy"/></span>
                  <span class="chip-label">Health</span>
                </span>
              </div>
            </div>
            <div class="step-card" data-step="3">
              <span class="ghost-num" aria-hidden="true">03</span>
              <span class="step-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="2"><path d="M12 3l1.9 5.2L19 10l-5.1 1.8L12 17l-1.9-5.2L5 10l5.1-1.8z"/></svg></span>
              <h3>Discover your patterns</h3>
              <p>Kygo connects your meals and your metrics to show which foods are helping or hurting your sleep, energy, and recovery.</p>
              <div class="hfoot hfoot-results">
                <span class="result-pill good">
                  <span class="result-line"><span class="arrow">&#8593;</span> Dinner before 7pm</span>
                  <span class="result-stat">+23 min sleep</span>
                </span>
                <span class="result-pill bad">
                  <span class="result-line"><span class="arrow">&#8595;</span> Late caffeine</span>
                  <span class="result-stat">&#8722;9 pt Sleep</span>
                </span>
              </div>
            </div>
          </div>
          <div class="steps-cta">
            <kygo-cta slug="home-how-it-works" surface="home" note=""></kygo-cta>
          </div>
        </div>
      </section>
    `;
  }
  setupAnimations() {
    const section = this.shadowRoot.querySelector('.insights-section');
    if (!section) return;
    if ('IntersectionObserver' in window) {
      this.animationObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
      this.animationObserver.observe(section);
    } else {
      section.classList.add('reveal');
    }
  }
}
customElements.define('kygo-insights-steps', KygoInsightsSteps);


/* ========================================
   5. KYGO CORRELATIONS OVERVIEW
   Tag: kygo-correlations-overview
   Dark navy section: narrative copy + an example correlation card with an
   IntersectionObserver-driven contributor panel that expands in view.
======================================== */
class KygoCorrelationsOverview extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._settings = {};
    this._revealObserver = null;
    this._panelObserver = null;
    this._panelTimer = null;
  }
  connectedCallback() {
    this._parseWixAttributes();
    this.render();
    this._setupReveal();
    this._setupContributorPanel();
    __seo(this, 'How Kygo correlations work: Kygo finds personal food-body patterns from your own logged data, not generic studies. Example: caffeine over 95mg after 2pm lowers HRV by about 8 ms (32 ms on low-caffeine days vs 24 ms on high-caffeine days), based on 47 days compared and measured one day later. Findings build confidence over time (Developing, then Emerging, then Likely Real), and every correlation opens to the meals behind it (coffee 62%, pre-workout 28%, chocolate 10%).');
  }
  disconnectedCallback() {
    if (this._revealObserver) this._revealObserver.disconnect();
    if (this._panelObserver) this._panelObserver.disconnect();
    clearTimeout(this._panelTimer);
  }
  static get observedAttributes() { return ['wixsettings']; }
  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    this._parseWixAttributes();
    this.render();
    this._setupReveal();
    this._setupContributorPanel();
  }
  _parseWixAttributes() {
    try {
      const wixsettings = this.getAttribute('wixsettings');
      if (wixsettings) this._settings = JSON.parse(wixsettings);
    } catch (e) {}
  }
  _getSetting(key, fallback) {
    return this._settings[key] || this.getAttribute(key) || fallback;
  }
  _setupReveal() {
    requestAnimationFrame(() => {
      const section = this.shadowRoot.querySelector('.corr-section');
      if (!section) return;
      if ('IntersectionObserver' in window) {
        this._revealObserver = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('reveal');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
        this._revealObserver.observe(section);
      } else {
        section.classList.add('reveal');
      }
    });
  }
  _setupContributorPanel() {
    requestAnimationFrame(() => {
      const anchor = this.shadowRoot.querySelector('.compare');
      const panel = this.shadowRoot.querySelector('.panel');
      if (!anchor || !panel) return;
      if (!('IntersectionObserver' in window)) { panel.classList.add('expanded'); return; }
      // Expand once the comparison bars are well in view, then leave it open —
      // no re-collapse on scroll-away (that read as jumpy / half-open).
      this._panelObserver = new IntersectionObserver((entries, obs) => {
        if (entries.some(e => e.isIntersecting)) {
          this._panelTimer = setTimeout(() => panel.classList.add('expanded'), 220);
          obs.disconnect();
        }
      }, { threshold: 0.6, rootMargin: '0px 0px -40px 0px' });
      this._panelObserver.observe(anchor);
    });
  }
  render() {
    const kicker = this._getSetting('kicker', 'How correlations work');
    const heading = this._getSetting('heading', 'Patterns only your data could show.');
    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
        :host{--green:#22C55E;--green-dark:#16A34A;display:block;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;background:#0F172A;color:#0F172A;line-height:1.6;-webkit-font-smoothing:antialiased}
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        @keyframes hiwUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        .corr-section{position:relative;background:#0F172A;padding:clamp(44px,5.5vw,72px) 0;overflow:hidden}
        .corr-glow{position:absolute;top:-180px;right:-120px;width:600px;height:600px;background:radial-gradient(circle,rgba(34,197,94,.16) 0%,transparent 62%);pointer-events:none}
        .corr-grid{position:relative;max-width:1200px;margin:0 auto;padding:0 20px;display:grid;grid-template-columns:minmax(0,1fr);gap:32px;align-items:center}
        .kicker{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#22C55E;margin-bottom:12px}
        .corr-copy h2{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:clamp(28px,3.4vw,40px);line-height:1.08;letter-spacing:-0.03em;color:#fff;margin-bottom:16px}
        .corr-copy p{font-size:clamp(16px,2vw,18px);color:#94A3B8;margin-bottom:14px}
        .corr-copy p.p2{margin-bottom:26px}
        .ladder{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
        .ladder .pill{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:12px;letter-spacing:.4px;padding:6px 12px;border-radius:6px;white-space:nowrap}
        .ladder .arrow{color:#475569}
        @media(max-width:480px){
          .ladder{flex-wrap:nowrap;gap:5px}
          .ladder .pill{font-size:10.5px;letter-spacing:.2px;padding:5px 7px}
          .ladder .arrow{font-size:11px}
        }
        .pill.developing{color:#94A3B8;background:rgba(255,255,255,.07)}
        .pill.emerging{color:#CBD5E1;background:rgba(255,255,255,.14)}
        .pill.likely{color:#22C55E;background:rgba(34,197,94,.16)}
        .wcard{background:#fff;border:2px solid #E2E8F0;border-radius:20px;padding:22px 18px;box-shadow:0 20px 40px -20px rgba(0,0,0,.5);transition:border-color .3s ease,box-shadow .3s ease,transform .3s ease}
        .wcard:hover{border-color:#22C55E;box-shadow:0 16px 36px rgba(0,0,0,.28);transform:translateY(-4px)}
        .wcard-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:20px}
        .wcard-eyebrow{font-size:11px;font-weight:700;letter-spacing:.6px;color:#475569;margin-bottom:4px}
        .wcard-title{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:clamp(19px,4.5vw,22px);color:#0F172A;line-height:1.2}
        .delta{flex-shrink:0;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:13px;color:#B91C1C;background:#FEF2F2;padding:6px 12px;border-radius:999px;white-space:nowrap}
        .compare{display:flex;flex-direction:column;gap:12px;background:#F1F5F9;border-radius:14px;padding:16px}
        .crow{display:flex;align-items:center;gap:12px}
        .crow-label{width:104px;flex-shrink:0;font-size:12.5px;color:#475569}
        .crow-label .days{color:#475569}
        .crow-track{flex:1;min-width:40px;height:9px;background:#E2E8F0;border-radius:99px;overflow:hidden}
        .crow-fill{display:block;height:100%;border-radius:99px}
        .crow-val{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;color:#0F172A;width:44px;text-align:right}
        .panel{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .55s cubic-bezier(.4,0,.2,1),opacity .4s ease-out}
        .panel.expanded{grid-template-rows:1fr;opacity:1}
        .panel-inner{overflow:hidden;min-height:0}
        .panel-pad{padding-top:20px}
        .panel-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:11px}
        .panel-head .lbl{font-size:11px;font-weight:700;letter-spacing:.6px;color:#475569}
        .panel-head .total{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:13px;color:#0F172A}
        .seg{display:flex;gap:3px;height:14px;border-radius:99px;overflow:hidden;margin-bottom:14px}
        .seg span{border-radius:99px}
        .legend{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}
        .legend .item{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
        .legend .dot{width:8px;height:8px;border-radius:99px;flex-shrink:0}
        .legend .name{font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:13px;color:#0F172A}
        .legend .pct{font-size:12.5px;color:#475569}
        .chips{display:flex;flex-wrap:nowrap;align-items:center;gap:8px;margin-top:20px;padding-top:18px;border-top:1px solid #F1F5F9}
        .chip{display:inline-flex;align-items:center;font-weight:600;font-size:12.5px;padding:6px 12px;border-radius:999px;white-space:nowrap;background:#F1F5F9;color:#475569}
        .chip.real{gap:6px;background:#ECFDF5;color:#15803D;font-weight:700}
        .chip.real svg{width:13px;height:13px}
        @media(max-width:480px){.chips{gap:7px}.chip{font-size:12px;padding:5px 10px}.chip.real{gap:5px}.chip.real svg{width:12px;height:12px}}
        @media(max-width:339px){.chips{flex-wrap:wrap}}
        .corr-section.reveal .corr-copy{animation:hiwUp .6s ease-out both}
        .corr-section.reveal .wcard{animation:hiwUp .6s ease-out .1s both}
        @media(min-width:480px){
          .wcard{padding:clamp(24px,2.4vw,30px)}
          .compare{gap:14px;padding:18px 20px}
          .crow{gap:14px}
          .crow-label{width:152px;font-size:13px}
          .crow-track{min-width:60px}
          .crow-val{font-size:15px;width:52px}
          .wcard-title{font-size:22px}
        }
        @media(min-width:900px){
          .corr-grid{padding:0 40px;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(40px,5vw,72px)}
        }
        @media(prefers-reduced-motion:reduce){
          .corr-section.reveal .corr-copy,.corr-section.reveal .wcard{animation:none}
          .wcard:hover{transform:none}
          .panel{transition:none;grid-template-rows:1fr;opacity:1}
        }
      </style>
      <section class="corr-section">
        <div class="corr-glow"></div>
        <div class="corr-grid">
          <div class="corr-copy">
            <div class="kicker">${kicker}</div>
            <h2>${heading}</h2>
            <p>See how your body responds every time a food shows up in your log.</p>
            <p class="p2">Patterns surface once they've held up long enough to trust, and every finding opens to the meals behind it.</p>
            <div class="ladder">
              <span class="pill developing">DEVELOPING</span>
              <span class="arrow">&#8594;</span>
              <span class="pill emerging">EMERGING</span>
              <span class="arrow">&#8594;</span>
              <span class="pill likely">LIKELY REAL</span>
            </div>
          </div>
          <div class="wcard">
            <div class="wcard-head">
              <div>
                <div class="wcard-eyebrow">LATE CAFFEINE &#8594; HRV</div>
                <div class="wcard-title">Over 95mg of caffeine after 2pm drops HRV by 8ms next day</div>
              </div>
              <span class="delta">&#8722;8 ms</span>
            </div>
            <div class="compare">
              <div class="crow">
                <span class="crow-label">Under 95mg <span class="days">&#183; 31 days</span></span>
                <span class="crow-track"><span class="crow-fill" style="width:72%;background:#64748B"></span></span>
                <span class="crow-val">32 ms</span>
              </div>
              <div class="crow">
                <span class="crow-label">Over 95mg <span class="days">&#183; 16 days</span></span>
                <span class="crow-track"><span class="crow-fill" style="width:48%;background:#EF4444"></span></span>
                <span class="crow-val">24 ms</span>
              </div>
            </div>
            <div class="panel">
              <div class="panel-inner">
                <div class="panel-pad">
                  <div class="panel-head">
                    <span class="lbl">WHERE THE CAFFEINE CAME FROM</span>
                    <span class="total">365mg</span>
                  </div>
                  <div class="seg">
                    <span style="width:62%;background:#EF4444"></span>
                    <span style="width:28%;background:#F87171"></span>
                    <span style="width:10%;background:#CBD5E1"></span>
                  </div>
                  <div class="legend">
                    <span class="item"><span class="dot" style="background:#EF4444"></span><span class="name">Coffee</span><span class="pct">62%</span></span>
                    <span class="item"><span class="dot" style="background:#F87171"></span><span class="name">Pre-workout</span><span class="pct">28%</span></span>
                    <span class="item"><span class="dot" style="background:#CBD5E1"></span><span class="name">Chocolate</span><span class="pct">10%</span></span>
                  </div>
                </div>
              </div>
            </div>
            <div class="chips">
              <span class="chip real"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>Likely real</span>
              <span class="chip">47 days</span>
              <span class="chip">Next-day effect</span>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('kygo-correlations-overview', KygoCorrelationsOverview);


/* ========================================
   6. KYGO FEATURES USERS LOVE
   Tag: kygo-features-users-love
   Gray-50 section: centered header + six equal feature cards.
======================================== */
class KygoFeaturesUsersLove extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._settings = {};
    this._observer = null;
  }
  connectedCallback() {
    this._parseWixAttributes();
    this.render();
    this._setupReveal();
    __seo(this, 'Features Kygo users love: the everyday details that keep you logging past week two. Dietitian Verified Database: over 5 million foods cross-checked against USDA, with full vitamin and mineral detail, not just macros. Track Your Supplement Stack by voice and see whether it moved anything. Water and Weight sit next to your macros on the Today screen. Best Source Wins: when two wearables disagree, Kygo knows which one to trust for each metric. Run an Experiment: put one food on trial for two weeks and get a verdict. One Tap Repeats for saved foods, reusable meals, and yesterday’s dinner.');
  }
  disconnectedCallback() {
    if (this._observer) this._observer.disconnect();
  }
  static get observedAttributes() { return ['wixsettings']; }
  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    this._parseWixAttributes();
    this.render();
    this._setupReveal();
  }
  _parseWixAttributes() {
    try {
      const wixsettings = this.getAttribute('wixsettings');
      if (wixsettings) this._settings = JSON.parse(wixsettings);
    } catch (e) {}
  }
  _getSetting(key, fallback) {
    return this._settings[key] || this.getAttribute(key) || fallback;
  }
  _setupReveal() {
    requestAnimationFrame(() => {
      const section = this.shadowRoot.querySelector('.ful-section');
      if (!section) return;
      if ('IntersectionObserver' in window) {
        this._observer = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('reveal');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
        this._observer.observe(section);
      } else {
        section.classList.add('reveal');
      }
    });
  }
  render() {
    const kicker = this._getSetting('kicker', 'Features our users love');
    const heading = this._getSetting('heading', "The details you'll use every day");
    const lead = this._getSetting('lead', 'Not the headline features. The ones that keep you logging past week two.');
    const cards = [
      { t: 'Dietitian Verified Database', p: 'Over 5 million foods, cross checked against USDA. Full vitamin and mineral detail, not just macros.', svg: '<path d="M20 6.5V17c0 1.7-3.6 3-8 3s-8-1.3-8-3V6.5"/><ellipse cx="12" cy="6.5" rx="8" ry="3"/><path d="M9 13.2l2 2 4-4"/>' },
      { t: 'Track Your Supplement Stack', p: 'Build your stack, log it by voice, keep the streak. Then see whether it moved anything.', svg: '<path d="M11.5 21.5a4.95 4.95 0 0 1-7-7l7-7a4.95 4.95 0 0 1 7 7z"/><path d="M8 13l6-6"/>' },
      { t: 'Water and Weight, Same View', p: 'Hydration and weight sit next to your macros on the Today screen. One glance, whole day.', svg: '<path d="M12 2.7l4.9 6.6a6.1 6.1 0 1 1-9.8 0z"/><path d="M9.5 14.5h5"/>' },
      { t: 'Best Source Wins', p: 'Wear two devices and they will disagree. Kygo knows which one to trust for each metric.', svg: '<path d="M12 3v18"/><path d="M4 8h16"/><path d="M4 8l-2 6h6z"/><path d="M18 8l-2 6h6z"/>' },
      { t: 'Run an Experiment', p: 'Put one food on trial for two weeks. Kygo tracks the days and gives you a verdict.', svg: '<path d="M9 3h6"/><path d="M10 3v5.5L5.2 18A2 2 0 0 0 7 21h10a2 2 0 0 0 1.8-3L14 8.5V3"/><path d="M7.5 14h9"/>' },
      { t: 'One Tap Repeats', p: "Saved foods, reusable meals, and yesterday's dinner copied straight into today.", svg: '<path d="M4 9V7a3 3 0 0 1 3-3h10"/><path d="M14 1.5L17 4l-3 2.5"/><path d="M20 15v2a3 3 0 0 1-3 3H7"/><path d="M10 22.5L7 20l3-2.5"/>' }
    ];
    const cardHtml = cards.map(c => `
            <div class="fcard">
              <div class="fcard-row">
                <span class="fic"><svg viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${c.svg}</svg></span>
                <div>
                  <h3>${c.t}</h3>
                  <p>${c.p}</p>
                </div>
              </div>
            </div>`).join('');
    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
        :host{--green:#22C55E;--green-dark:#16A34A;display:block;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;background:#F1F5F9;color:#0F172A;line-height:1.6;-webkit-font-smoothing:antialiased}
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        @keyframes hiwUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        .ful-section{padding:clamp(48px,6vw,80px) 0;background:#F1F5F9}
        .container{max-width:1200px;margin:0 auto;padding:0 20px}
        .ful-head{text-align:center;max-width:660px;margin:0 auto 48px}
        .kicker{font-weight:700;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#15803D;margin-bottom:12px}
        .ful-head h2{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:clamp(28px,3.8vw,40px);line-height:1.08;letter-spacing:-0.03em;color:#0F172A;margin-bottom:14px}
        .ful-head p{font-size:clamp(16px,2.2vw,18px);color:#475569}
        .ful-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:20px}
        .fcard{background:#fff;border:2px solid #E2E8F0;border-radius:20px;padding:clamp(24px,3vw,32px) clamp(20px,2.6vw,28px);box-shadow:0 4px 12px rgba(0,0,0,0.04);transition:border-color .3s ease,box-shadow .3s ease,transform .6s ease-out}
        .fcard:hover{border-color:#22C55E;box-shadow:0 12px 32px rgba(0,0,0,0.08);transform:translateY(-4px)}
        .fcard-row{display:flex;align-items:flex-start;gap:14px}
        .fic{flex-shrink:0;display:flex;width:48px;height:48px;border-radius:12px;background:#22C55E;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(34,197,94,0.25)}
        .fic svg{width:24px;height:24px}
        .fcard h3{font-family:'Space Grotesk',-apple-system,sans-serif;font-weight:600;line-height:1.2;font-size:clamp(18px,4.5vw,20px);color:#0F172A;margin-bottom:4px;transition:color .3s ease}
        .fcard:hover h3{color:#16A34A}
        .fcard p{color:#475569;font-size:clamp(13px,3.5vw,14px);line-height:1.5}
        .ful-section.reveal .ful-head{animation:hiwUp .6s ease-out both}
        .ful-section.reveal .fcard{animation:hiwUp .6s ease-out both}
        .ful-section.reveal .fcard:nth-child(1){animation-delay:.08s}
        .ful-section.reveal .fcard:nth-child(2){animation-delay:.16s}
        .ful-section.reveal .fcard:nth-child(3){animation-delay:.24s}
        .ful-section.reveal .fcard:nth-child(4){animation-delay:.32s}
        .ful-section.reveal .fcard:nth-child(5){animation-delay:.40s}
        .ful-section.reveal .fcard:nth-child(6){animation-delay:.48s}
        @media(max-width:600px){
          .ful-head{margin-bottom:28px}
          .ful-grid{gap:12px}
          .fcard{padding:16px 16px}
          .fcard-row{gap:12px}
          .fic{width:40px;height:40px;border-radius:10px;box-shadow:0 3px 9px rgba(34,197,94,0.22)}
          .fic svg{width:20px;height:20px}
          .fcard h3{font-size:16px;margin-bottom:2px}
          .fcard p{font-size:13px;line-height:1.45}
        }
        @media(prefers-reduced-motion:reduce){
          .ful-section.reveal .ful-head,.ful-section.reveal .fcard{animation:none}
          .fcard:hover{transform:none}
        }
      </style>
      <section class="ful-section">
        <div class="container">
          <div class="ful-head">
            <div class="kicker">${kicker}</div>
            <h2>${heading}</h2>
            <p>${lead}</p>
          </div>
          <div class="ful-grid">${cardHtml}
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('kygo-features-users-love', KygoFeaturesUsersLove);


/* ========================================
   7. KYGO FOUNDER (Why I built Kygo — below Features Users Love)
   Tag: kygo-founder
   Compact dark founder card that sits ABOVE the FAQ (see kygo-home order).
   A visible lead paragraph plus a "Read the full story" toggle that expands
   the pull-quote and closing paragraphs. Entrance reveal is pure CSS.
======================================== */
class KygoFounder extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  connectedCallback() {
    this.render();
    this.setupToggle();
    this._observer = __revealOnScroll(this.shadowRoot.querySelector('.founder-story'));
    __seo(this, 'Why I built Kygo: a note from Ryan, Founder of Kygo Health. I wanted logging that takes seconds, not minutes, and insights that align to your individual metrics and diet, not generic advice. That is why I built Kygo. "Your sleep latency increases 8 minutes when you consume caffeine after 3pm." That is not from a study; that is YOUR body telling you something specifically. Kygo brings everything together and automatically finds the correlations that matter. No more guessing. No more generic advice. Just personalized insights based on YOUR data. I hope Kygo can make a positive impact in your life as well.');
  }
  disconnectedCallback() {
    if (this._observer) this._observer.disconnect();
  }
  setupToggle() {
    const note = this.shadowRoot.querySelector('.founder-note');
    const btn = this.shadowRoot.querySelector('.founder-toggle');
    if (!note || !btn) return;
    const label = btn.childNodes[0];
    btn.addEventListener('click', () => {
      const open = note.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (label) label.nodeValue = open ? 'Show less ' : 'Read the full story ';
    });
  }
  render() {
    const founderName = this.getAttribute('founder-name') || 'Ryan';
    const founderTitle = this.getAttribute('founder-title') || 'Founder, Kygo Health';
    const logoUrl = 'https://static.wixstatic.com/media/273a63_d0b94a6b9cb54aff93a61cb4f2229b21~mv2.png/v1/crop/x_138,y_134,w_720,h_720/fill/w_160,h_160,al_c/kygo-logo.png';
    this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;--dark:#0F172A;--green:#22C55E;--green-dark:#16A34A;--gray-400:#94A3B8;--gray-700:#334155;line-height:1.6;-webkit-font-smoothing:antialiased}
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        h4{font-family:'Space Grotesk',-apple-system,sans-serif;font-weight:600;line-height:1.2}
        @keyframes revealUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
        .container{max-width:1200px;margin:0 auto;padding:0 20px}
        .founder-story{padding:48px 0;background:#0F172A;position:relative;overflow:hidden}
        .founder-story::before{content:'';position:absolute;top:0;left:0;right:0;bottom:0;background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");pointer-events:none}
        .founder-content{max-width:720px;margin:0 auto;position:relative;z-index:1}
        .founder-note{background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:20px;padding:26px 28px}
        .founder-story.reveal .founder-note{animation:revealUp .6s ease-out both}
        @media(prefers-reduced-motion:reduce){.founder-story.reveal .founder-note{animation:none}}
        .founder-note-head{display:flex;align-items:center;gap:14px;margin-bottom:16px}
        .founder-avatar{width:46px;height:46px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:rgba(34,197,94,0.12);border-radius:50%;padding:9px}
        .founder-avatar img{width:100%;height:100%;object-fit:contain}
        .founder-eyebrow{font-family:'Space Grotesk',-apple-system,sans-serif;font-size:11px;font-weight:600;letter-spacing:0.09em;text-transform:uppercase;color:#4ADE80;margin-bottom:3px}
        .founder-info h4{color:#fff;font-size:15px;font-weight:600;line-height:1.25}
        .founder-info h4 span{color:var(--gray-400);font-weight:500}
        .founder-lead{color:#CBD5E1;font-size:15.5px;line-height:1.75}
        .founder-more{max-height:0;overflow:hidden;opacity:0;transition:max-height .4s ease,opacity .35s ease,margin-top .4s ease}
        .founder-note.open .founder-more{max-height:640px;opacity:1;margin-top:18px}
        .founder-quote{background:rgba(34,197,94,0.1);border-left:4px solid var(--green);padding:16px 20px;border-radius:0 12px 12px 0;margin-bottom:16px}
        .founder-quote p{color:#fff;font-style:italic;font-size:15.5px;line-height:1.6}
        .founder-more>p{color:var(--gray-400);font-size:15px;line-height:1.75;margin-bottom:14px}
        .founder-more>p:last-child{margin-bottom:0}
        .founder-toggle{margin-top:16px;background:none;border:none;cursor:pointer;color:#4ADE80;font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:600;display:inline-flex;align-items:center;gap:8px;padding:0;transition:color .2s ease}
        .founder-toggle:hover{color:#6EE7A0}
        .founder-toggle .chev{transition:transform .3s ease;display:inline-block;font-size:15px}
        .founder-note.open .founder-toggle .chev{transform:rotate(90deg)}
        @media(prefers-reduced-motion:reduce){.founder-note{animation:none}}
        @media(min-width:768px){
          .founder-story{padding:64px 0}
          .founder-note{padding:32px 34px}
        }
      </style>
      <section class="founder-story">
        <div class="container">
          <div class="founder-content">
            <div class="founder-note">
              <div class="founder-note-head">
                <div class="founder-avatar"><img src="${logoUrl}" alt="Kygo Health"></div>
                <div class="founder-info">
                  <div class="founder-eyebrow">Why I built Kygo</div>
                  <h4>${founderName} <span>· ${founderTitle}</span></h4>
                </div>
              </div>
              <p class="founder-lead">I wanted logging that takes seconds, not minutes, and insights that align to your individual metrics and diet, not generic advice. That's why I built Kygo.</p>
              <div class="founder-more">
                <div class="founder-quote">
                  <p>"Your sleep latency increases 8 minutes when you consume caffeine after 3pm." That's not from a study; that's YOUR body telling you something specifically.</p>
                </div>
                <p>Kygo brings everything together and automatically finds the correlations that matter. No more guessing. No more generic advice. Just personalized insights based on YOUR data.</p>
                <p>I hope Kygo can make a positive impact in your life as well.</p>
              </div>
              <button class="founder-toggle" type="button" aria-expanded="false">Read the full story <span class="chev">→</span></button>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('kygo-founder', KygoFounder);


/* ========================================
   8. KYGO TESTIMONIALS (approved, anonymized user quotes)
   Tag: kygo-testimonials
   Continuously auto-scrolling social-proof marquee rendered between the FAQ
   and the final CTA (see kygo-home wrapper order). Star-rated cards with a
   green initial-avatar; the set is duplicated once for a seamless loop, the
   marquee pauses on hover, and it falls back to a scrollable row under
   prefers-reduced-motion.
======================================== */
class KygoTestimonials extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._settings = {};
  }
  connectedCallback() {
    this._parseWixAttributes();
    this.render();
    this._observer = __revealOnScroll(this.shadowRoot.querySelector('.testimonials-section'));
    __seo(this, 'What Kygo users say: "I\'ve boosted my deep sleep after making changes to stop the age-related slow-wave decline." (Oura user) "I love the experiments and the insights, like seeing how fat impacts my sleep." (Kygo user) "I always get excited when I see your posts. The research is truly valued, and the app is amazing." (Oura user) "Insights into how different nutrients impact my sleep and resting heart rate keep me engaged." (App Store review) "Very interesting. I noticed not getting enough time in bed was the biggest impact for me. Once I fixed that, my stats improved." (Oura user)');
  }
  disconnectedCallback() {
    if (this._observer) this._observer.disconnect();
  }
  _parseWixAttributes() {
    try {
      const wixsettings = this.getAttribute('wixsettings');
      if (wixsettings) this._settings = JSON.parse(wixsettings);
    } catch (e) {}
  }
  static get observedAttributes() { return ['wixsettings']; }
  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    this._parseWixAttributes();
    this.render();
  }
  render() {
    const stars = `<div class="t-stars">${Array(5).fill('<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.6 5.7 6.2.6-4.7 4.2 1.4 6.1L12 19.9 6.5 19.1l1.4-6.1L3.2 8.8l6.2-.6z"/></svg>').join('')}</div>`;
    const card = (q, a, dup) => `<figure class="t-card"${dup ? ' aria-hidden="true"' : ''}><blockquote>${stars}<p>${q}</p></blockquote><figcaption><span class="t-avatar">${a.charAt(0)}</span><span class="t-meta"><span class="t-name">${a}</span></span></figcaption></figure>`;
    const data = [
      ['"I\'ve boosted my deep sleep after making changes to stop the age-related slow-wave decline."', 'Oura user'],
      ['"I love the experiments and the insights, like seeing how fat impacts my sleep."', 'Kygo user'],
      ['"I always get excited when I see your posts. The research is truly valued, and the app is amazing."', 'Oura user'],
      ['"Insights into how different nutrients impact my sleep and resting heart rate keep me engaged."', 'App Store review'],
      ['"Very interesting. I noticed not getting enough time in bed was the biggest impact for me. Once I fixed that, my stats improved."', 'Oura user']
    ];
    const cards = data.map(([q, a]) => card(q, a, false)).join('\n            ');
    const dupes = data.map(([q, a]) => card(q, a, true)).join('\n            ');
    this.shadowRoot.innerHTML = `
      <style>
        :host{--dark:#0F172A;--green:#22C55E;--green-dark:#16A34A;--gray-50:#f9fafb;--gray-200:#E2E8F0;--gray-400:#94A3B8;--gray-600:#475569;display:block;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;-webkit-font-smoothing:antialiased;line-height:1.6}
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        @keyframes tmarquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes revealUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
        .testimonials-section{padding:48px 0;background:#fff}
        .container{max-width:1200px;margin:0 auto;padding:0 20px}
        .testimonials-section.reveal .t-head{animation:revealUp .6s ease-out both}
        .testimonials-section.reveal .t-marquee{animation:revealUp .6s ease-out .1s both}
        .t-head{text-align:center;margin-bottom:28px;max-width:560px;margin-left:auto;margin-right:auto}
        .t-eyebrow{font-family:'Space Grotesk',-apple-system,sans-serif;font-size:11px;font-weight:600;letter-spacing:0.09em;text-transform:uppercase;color:#15803D;margin-bottom:8px}
        .t-head h2{font-family:'Space Grotesk',-apple-system,sans-serif;font-weight:600;line-height:1.2;font-size:24px;color:var(--dark);margin-bottom:10px}
        .t-head p{color:#475569;font-size:15px;line-height:1.6}
        .t-viewport{overflow:hidden;position:relative;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
        .t-track{display:flex;width:max-content;padding:8px 0 12px;animation:tmarquee 48s linear infinite;will-change:transform}
        .t-viewport:hover .t-track{animation-play-state:paused}
        .t-card{flex:0 0 auto;width:262px;margin-right:14px;background:#fff;border:1px solid var(--gray-200);border-radius:20px;padding:18px 18px;box-shadow:0 4px 16px rgba(15,23,42,0.05);display:flex;flex-direction:column;gap:12px;transition:border-color 0.25s ease,box-shadow 0.25s ease,transform 0.25s ease}
        .t-card:hover{border-color:var(--green);box-shadow:0 12px 28px rgba(34,197,94,0.12);transform:translateY(-4px)}
        .t-card blockquote{border:0;display:flex;flex-direction:column;gap:12px;flex:1}
        .t-stars{display:flex;gap:3px;color:var(--green)}
        .t-stars svg{width:16px;height:16px}
        .t-card p{color:var(--dark);font-size:13.5px;line-height:1.5;font-weight:500}
        .t-card figcaption{display:flex;align-items:center;gap:11px;padding-top:14px;border-top:1px solid #F1F5F9}
        .t-avatar{width:36px;height:36px;flex-shrink:0;border-radius:50%;background:rgba(34,197,94,0.12);color:#15803D;display:flex;align-items:center;justify-content:center;font-family:'Space Grotesk',-apple-system,sans-serif;font-weight:600;font-size:15px}
        .t-meta{display:flex;flex-direction:column;line-height:1.3;min-width:0}
        .t-meta .t-name{color:var(--dark);font-size:13.5px;font-weight:600}
        @media(min-width:768px){
          .testimonials-section{padding:64px 0}
          .t-head{margin-bottom:36px}
          .t-head h2{font-size:30px}
          .t-card{width:340px;padding:24px 22px;gap:16px;border-radius:20px}
          .t-card p{font-size:15px;line-height:1.6}
        }
        @media(min-width:1024px){
          .testimonials-section{padding:80px 0}
        }
        @media(prefers-reduced-motion:reduce){
          .t-viewport{overflow-x:auto;-webkit-mask-image:none;mask-image:none}
          .t-track{animation:none}
          .testimonials-section.reveal .t-head,.testimonials-section.reveal .t-marquee{animation:none}
        }
      </style>
      <section class="testimonials-section">
        <div class="container">
          <div class="t-head">
            <div class="t-eyebrow">Testimonials</div>
            <h2>What our users say</h2>
            <p>Real reviews from people who connected a wearable and started seeing their own patterns.</p>
          </div>
          <div class="t-marquee">
            <div class="t-viewport">
              <div class="t-track">
            ${cards}
            ${dupes}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('kygo-testimonials', KygoTestimonials);


/* ========================================
   9. KYGO INLINE CTA BAND
   Tag: kygo-inline-cta
   Thin one-line CTA band below Testimonials: headline + proof strip + the two
   store buttons. Deliberately the lightest CTA on the page.
======================================== */
class KygoInlineCta extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._settings = {};
    this._observer = null;
  }
  connectedCallback() {
    __ensureKygoCta();
    this._parseWixAttributes();
    this.render();
    this._setupReveal();
    __seo(this, 'Your patterns are already in your data. Go find them. Start Kygo on the web at app.kygo.app, or on iPhone and Android. 2-minute setup, every wearable connected (Oura, WHOOP, Polar, Apple Watch, Garmin, Fitbit), and first patterns in 4 days. One account and one plan cover iOS, Android, and web.');
  }
  disconnectedCallback() {
    if (this._observer) this._observer.disconnect();
  }
  static get observedAttributes() { return ['wixsettings']; }
  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    this._parseWixAttributes();
    this.render();
    this._setupReveal();
  }
  _parseWixAttributes() {
    try {
      const wixsettings = this.getAttribute('wixsettings');
      if (wixsettings) this._settings = JSON.parse(wixsettings);
    } catch (e) {}
  }
  _getSetting(key, fallback) {
    return this._settings[key] || this.getAttribute(key) || fallback;
  }
  _setupReveal() {
    requestAnimationFrame(() => {
      const section = this.shadowRoot.querySelector('.band');
      const row = this.shadowRoot.querySelector('.band-row');
      if (!section || !row) return;
      if ('IntersectionObserver' in window) {
        this._observer = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              row.classList.add('reveal');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.2, rootMargin: '0px 0px -40px 0px' });
        this._observer.observe(section);
      } else {
        row.classList.add('reveal');
      }
    });
  }
  render() {
    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
        :host{--green:#22C55E;--green-dark:#16A34A;display:block;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#0F172A;line-height:1.6;-webkit-font-smoothing:antialiased}
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        @keyframes hiwUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        .band{background:#fff;padding:6px 20px clamp(28px,3.4vw,36px);margin-top:clamp(-40px,-4vw,-20px)}
        .band-row{display:flex;align-items:center;justify-content:space-between;gap:clamp(16px,3vw,40px);max-width:1160px;margin:0 auto}
        .band-headline{font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:clamp(19px,2.4vw,24px);line-height:1.25;letter-spacing:-0.02em;color:#0F172A}
        .band-headline span{color:#15803D}
        .band-meta{display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:13px;color:#475569;margin-top:8px}
        .band-meta .sep{color:#94A3B8}
        .band-btns{display:flex;align-items:center;gap:12px;flex-shrink:0}
        .cta-primary{display:flex;align-items:center;gap:8px;background:#22C55E;color:#0F172A;font-weight:600;font-size:15px;padding:14px 24px;border-radius:12px;white-space:nowrap;text-decoration:none;transition:background .25s ease,transform .25s ease,box-shadow .25s ease}
        .cta-primary:hover{background:#16A34A;transform:translateY(-2px);box-shadow:0 10px 20px rgba(34,197,94,0.3)}
        .cta-primary svg{width:17px;height:17px;flex-shrink:0}
        .cta-android{display:flex;align-items:center;gap:8px;background:#0F172A;color:#fff;font-weight:600;font-size:15px;padding:14px 24px;border-radius:12px;white-space:nowrap;text-decoration:none;transition:background .25s ease,transform .25s ease,box-shadow .25s ease}
        .cta-android:hover{background:#0F172A;transform:translateY(-2px);box-shadow:0 10px 20px rgba(15,23,42,0.22)}
        .cta-android svg{width:18px;height:18px;flex-shrink:0}
        .reveal{animation:hiwUp .6s ease-out both}
        @media(max-width:820px){
          .band-row{flex-direction:column;align-items:stretch;text-align:center;gap:20px}
          .band-btns{flex-direction:column;align-items:stretch}
          .band-btns > a{justify-content:center}
          .band-meta{justify-content:center}
        }
        @media(prefers-reduced-motion:reduce){
          .reveal{animation:none}
          .cta-primary:hover,.cta-android:hover{transform:none}
        }
      </style>
      <section class="band">
        <div class="band-row">
          <div>
            <div class="band-headline">Your patterns are already in your data. <span>Go find them.</span></div>
            <div class="band-meta">
              <span>2-min setup</span><span class="sep">&#8226;</span><span>Every wearable connected</span><span class="sep">&#8226;</span><span>First patterns in 4 days</span>
            </div>
          </div>
          <div class="band-btns">
            <kygo-cta compact slug="home-band" surface="home" note=""></kygo-cta>
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('kygo-inline-cta', KygoInlineCta);


/* ========================================
   10. KYGO FAQ
   Tag: kygo-faq
======================================== */
class KygoFaq extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  disconnectedCallback() {
    if (this._observer) this._observer.disconnect();
  }
  connectedCallback() {
    this.render();
    this._observer = __revealOnScroll(this.shadowRoot.querySelector('.faq'));
    __seo(this, 'Frequently asked questions about Kygo Health: nutrition tracking, wearable integration, AI-powered food logging, and personalized health insights. What is Kygo? Most apps show you a sleep or HRV score and stop there. Kygo, available on iPhone and Android, connects your wearable data to your food and supplements so you can see why your numbers move, not just what they are. Logging is effortless: snap a photo, use your voice, type it, or scan, with no manual database searching. Connect Garmin, Fitbit, Oura, Apple Health, and Health Connect to pull the most accurate metrics from each device, and Kygo correlates them with your sleep, HRV, energy, and recovery to reveal what actually works for you. Other common questions include how Kygo differs from calorie-only trackers (it shows food-body correlations), which wearables are supported (Oura Ring, Garmin, Fitbit, WHOOP, Polar, Apple Health, and Health Connect), how the AI food scanner works (photo recognition with over 5 million foods), and how long it takes to see correlations (first patterns on day 4 of logging).');
  }
  _faqData() {
    return [
      {
        q: 'Is my health data secure?',
        a: 'Yes, protected end to end. All traffic is encrypted with modern TLS and your data is encrypted at rest with AES-256, on accounts secured with bcrypt hashing and token-based authentication, with every request scoped so only you can reach your own data. We never sell your data. Your wearable connections use official OAuth you can revoke anytime, and deleting your account permanently purges your data. ',
        link: { href: 'https://www.kygo.app/privacy-policy', text: 'Read our privacy policy →' }
      },
      { q: 'What is Kygo?', a: 'Most apps show you a sleep or HRV score and stop there. Kygo, available on iPhone and Android, connects your wearable data to your food and supplements so you can see why your numbers move, not just what they are. Logging is effortless: snap a photo, use your voice, type it, or scan, with no manual database searching. Connect Garmin, Fitbit, Oura, Apple Health, and Health Connect to pull the most accurate metrics from each device.' },
      { q: 'How is Kygo different from MyFitnessPal?', a: 'MyFitnessPal tracks calories for weight loss. Kygo shows you how food affects your sleep, HRV, energy, and recovery by correlating your nutrition with your wearable data. It’s not about dieting, it’s about understanding your body’s unique responses.' },
      { q: 'Which devices do you support?', a: 'We integrate with Oura Ring, Garmin, Fitbit, WHOOP, Polar, Apple Health, and Health Connect. You can connect one device or multiple, we’ll combine the data to fill gaps and give you the most complete picture.' },
      { q: 'How long until I see correlations?', a: 'Basic trends show right away. Your first patterns appear on day 4 of logging. Vitamins, minerals and meal timing join in on day 7, and more of your wearable\'s metrics on day 15. Patterns get stronger as they keep holding up.' },
      { q: 'What does Kygo cost?', a: 'Kygo is free to download and starts with a 7-day free trial, then $49.99/year. That covers photo, voice, barcode and text logging, every wearable, food-body insights, supplement tracking, a daily factor spotlight, and nutrition write-back to Apple Health and Health Connect. Monthly ($9.99) and lifetime ($99.99) options are also available.' }
    ];
  }
  render() {
    const faqs = this._faqData().map(f => {
      const answer = f.link
        ? `${f.a}<a href="${f.link.href}" target="_blank" rel="noopener">${f.link.text}</a>`
        : f.a;
      return `
            <details class="faq-item">
              <summary>
                <span>${f.q}</span>
                <svg class="faq-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
              </summary>
              <div class="faq-answer">${answer}</div>
            </details>`;
    }).join('');
    this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;--dark:#0F172A;--navy:#0F172A;--green:#22C55E;--green-dark:#16A34A;--gray-200:#E2E8F0;--gray-400:#94A3B8;--gray-600:#475569;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;-webkit-font-smoothing:antialiased;line-height:1.6}
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        @keyframes hiwUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        .faq{padding:clamp(56px,7vw,88px) 20px;background:#F1F5F9}
        .faq.reveal .section-header{animation:hiwUp .6s ease-out both}
        .faq.reveal .faq-item{animation:hiwUp .6s ease-out both}
        .faq.reveal .faq-item:nth-child(1){animation-delay:.08s}
        .faq.reveal .faq-item:nth-child(2){animation-delay:.16s}
        .faq.reveal .faq-item:nth-child(3){animation-delay:.24s}
        .faq.reveal .faq-item:nth-child(4){animation-delay:.32s}
        .faq.reveal .faq-item:nth-child(5){animation-delay:.40s}
        .faq.reveal .faq-item:nth-child(6){animation-delay:.48s}
        @media(prefers-reduced-motion:reduce){.faq.reveal .section-header,.faq.reveal .faq-item{animation:none}}
        .container{max-width:760px;margin:0 auto}
        .section-header{text-align:center;margin-bottom:36px}
        .kicker{font-family:'Space Grotesk',-apple-system,sans-serif;font-size:11px;font-weight:600;letter-spacing:.9px;text-transform:uppercase;color:#15803D;margin-bottom:8px}
        .section-header h2{font-family:'Space Grotesk',-apple-system,sans-serif;font-weight:700;line-height:1.08;letter-spacing:-0.03em;font-size:clamp(28px,4vw,40px);color:var(--navy);margin-bottom:12px}
        .section-header p{color:var(--gray-600);font-size:clamp(16px,2.2vw,18px)}
        .section-header p a{color:#15803D;font-weight:600;text-decoration:none}
        .section-header p a:hover{text-decoration:underline}
        .faq-list{display:flex;flex-direction:column;gap:12px}
        .faq-item{background:#fff;border:2px solid var(--gray-200);border-radius:20px;overflow:hidden;box-shadow:0 4px 12px rgba(15,23,42,.04);transition:border-color .25s ease,box-shadow .25s ease}
        .faq-item summary{list-style:none;padding:20px 24px;font-weight:600;font-size:16px;color:var(--dark);display:flex;justify-content:space-between;align-items:center;gap:16px;cursor:pointer}
        .faq-item summary::-webkit-details-marker{display:none}
        .faq-chev{flex-shrink:0;width:20px;height:20px;color:var(--gray-400);transition:transform .25s ease,color .25s ease}
        .faq-item[open] .faq-chev{transform:rotate(180deg);color:var(--green)}
        .faq-item[open]{border-color:var(--green);box-shadow:0 4px 20px rgba(34,197,94,.1)}
        .faq-item[open] summary{color:#15803D}
        .faq-item:hover{border-color:var(--gray-400)}
        .faq-item[open]:hover{border-color:var(--green)}
        .faq-answer{padding:0 24px 20px;color:var(--gray-600);font-size:15px;line-height:1.7}
        .faq-answer a{color:#15803D;font-weight:600;text-decoration:none;white-space:nowrap}
        .faq-answer a:hover{text-decoration:underline}
      </style>
      <section class="faq" id="faq">
        <div class="container">
          <div class="section-header">
            <div class="kicker">Questions &amp; answers</div>
            <h2>Frequently asked questions</h2>
            <p>Everything you need to know before you start. <a href="https://www.kygo.app/faq">See the full help center</a>.</p>
          </div>
          <div class="faq-list">${faqs}
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('kygo-faq', KygoFaq);


/* ========================================
   11. KYGO FINAL CTA
   Tag: kygo-final-cta
   The closing call-to-action (dark card on a WHITE section background) that
   sits at the bottom of the homepage, after the testimonials. Entrance reveal
   is pure CSS.
======================================== */
class KygoFinalCta extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  connectedCallback() {
    __ensureKygoCta();
    this.render();
    this._observer = __revealOnScroll(this.shadowRoot.querySelector('.final-cta'));
    __seo(this, 'Download Kygo Health free on iOS and Android. Connect nutrition with Apple Watch, Oura Ring, Garmin, WHOOP, Polar, Fitbit, or Samsung Galaxy Watch data for personalized health insights. Free to download with a 7-day free trial, then $49.99 a year: AI food logging, wearable sync, and food-body correlation tracking. Setup takes about 2 minutes.');
  }
  disconnectedCallback() {
    if (this._observer) this._observer.disconnect();
  }
  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;--green:#22C55E;--green-dark:#16A34A;line-height:1.6;-webkit-font-smoothing:antialiased}
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        h2{font-family:'Space Grotesk',-apple-system,sans-serif;font-weight:600;line-height:1.2}
        @keyframes revealUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
        .container{max-width:1200px;margin:0 auto;padding:0 20px}
        .final-cta{padding:72px 0;background:#fff}
        .final-cta-inner{background:#0F172A;border-radius:20px;padding:40px 24px;text-align:center;position:relative;overflow:hidden;color:#fff}
        .final-cta.reveal .final-cta-inner{animation:revealUp .6s ease-out both}
        .final-cta-inner::before{content:'';position:absolute;top:-160px;right:-160px;width:520px;height:520px;background:radial-gradient(closest-side,rgba(34,197,94,0.30),transparent);pointer-events:none}
        .final-cta-inner::after{content:'';position:absolute;bottom:-180px;left:-180px;width:480px;height:480px;background:radial-gradient(closest-side,rgba(34,197,94,0.12),transparent);pointer-events:none}
        .final-cta-content{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center}
        .cta-pill{display:inline-flex;align-items:center;gap:8px;background:rgba(34,197,94,0.16);color:#6EE7A0;padding:6px 14px;border-radius:999px;font-family:'Space Grotesk',sans-serif;font-size:12px;font-weight:600;border:1px solid rgba(34,197,94,0.25);margin-bottom:18px}
        .cta-pill .dot{width:6px;height:6px;border-radius:50%;background:var(--green);box-shadow:0 0 8px var(--green)}
        .final-cta h2{font-size:clamp(26px,4.5vw,42px);line-height:1.05;color:#fff;margin-bottom:14px;max-width:22ch}
        .final-cta h2 span{color:var(--green)}
        .final-cta-content>p{color:rgba(255,255,255,0.72);margin-bottom:24px;font-size:clamp(14px,1.6vw,16px);max-width:56ch;line-height:1.6}
        .cta-buttons{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
        .cta-primary,.cta-android{background:var(--green);color:#0F172A;padding:14px 24px;border-radius:12px;font-weight:600;font-size:15px;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:transform .2s ease,box-shadow .2s ease,background .2s ease;cursor:pointer;border:none;font-family:inherit;-webkit-tap-highlight-color:transparent}
        .cta-primary:hover,.cta-android:hover{background:var(--green-dark);transform:translateY(-2px);box-shadow:0 10px 30px rgba(34,197,94,0.30)}
        .cta-primary:active,.cta-primary:focus,.cta-android:active,.cta-android:focus{outline:none;transform:translateY(0);box-shadow:0 4px 15px rgba(34,197,94,0.20)}
        .cta-primary svg,.cta-android svg{width:18px;height:18px}
        .cta-works{margin-top:26px;display:flex;flex-direction:column;align-items:center;gap:12px;color:rgba(255,255,255,0.6);font-size:13px}
        /* Logo tile + brand label, matching the homepage step-2 chips. Always one line. */
        .cta-badges{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:6px;row-gap:12px}
        .cta-chip{display:flex;flex-direction:column;align-items:center;gap:6px;flex:0 0 auto}
        .cta-chip-tile{width:40px;height:40px;flex-shrink:0;border-radius:11px;background:#fff;overflow:hidden;display:flex;align-items:center;justify-content:center}
        .cta-chip-tile img{width:100%;height:100%;object-fit:cover;border-radius:11px;display:block}
        .cta-chip-label{font-size:10px;font-weight:600;color:rgba(255,255,255,.6);white-space:nowrap}
        @media(max-width:449px){.cta-badges{gap:4px}.cta-chip-tile{width:36px;height:36px}.cta-chip-label{font-size:9.5px}}
        @media(max-width:403px){.cta-badges{gap:3px}.cta-chip-tile{width:30px;height:30px}.cta-chip-label{font-size:8px}}
        @media(max-width:360px){.cta-badges{gap:2px}.cta-chip-tile{width:28px;height:28px}.cta-chip-label{font-size:7.5px}}
        @media(max-width:340px){.cta-badges{gap:2px}.cta-chip-tile{width:26px;height:26px}.cta-chip-label{font-size:7px}}
        @media(prefers-reduced-motion:reduce){.final-cta.reveal .final-cta-inner{animation:none}}
        @media(max-width:480px){.cta-buttons{flex-direction:column;align-items:center}.cta-buttons .cta-primary,.cta-buttons .cta-android{width:100%;max-width:320px;justify-content:center;white-space:nowrap}}
        @media(min-width:768px){.final-cta{padding:96px 0}.final-cta-inner{padding:56px 40px}}
      </style>
      <section class="final-cta">
        <div class="container">
          <div class="final-cta-inner">
            <div class="final-cta-content">
              <div class="cta-pill"><span class="dot"></span> 7-Day Free Trial</div>
              <h2>Your wearable tracks it. <span>Kygo explains it.</span></h2>
              <p>Log meals in seconds and Kygo connects them to your sleep, HRV, and energy, so you finally see what works for you.</p>
              <div class="cta-buttons">
                <kygo-cta theme="dark" slug="home-final" surface="home" note="7-day free trial, then $49.99/year. Cancel anytime."></kygo-cta>
              </div>
              <div class="cta-works">
                <span>Works with</span>
                <div class="cta-badges">
                  <span class="cta-chip"><span class="cta-chip-tile"><img src="https://static.wixstatic.com/media/273a63_56ac2eb53faf43fab1903643b29c0bce~mv2.png" alt="Oura Ring" title="Oura Ring" loading="lazy" /></span><span class="cta-chip-label">Oura</span></span>
                  <span class="cta-chip"><span class="cta-chip-tile"><img src="https://static.wixstatic.com/media/273a63_1a1ba0e735ea4d4d865c04f7c9540e69~mv2.png" alt="Apple Health" title="Apple Health" loading="lazy" /></span><span class="cta-chip-label">Apple</span></span>
                  <span class="cta-chip"><span class="cta-chip-tile"><img src="https://static.wixstatic.com/media/273a63_c451e954ff8740338204915f904d8798~mv2.png" alt="Fitbit" title="Fitbit" loading="lazy" /></span><span class="cta-chip-label">Fitbit</span></span>
                  <span class="cta-chip"><span class="cta-chip-tile"><img src="https://static.wixstatic.com/media/273a63_0a60d1d6c15b421e9f0eca5c4c9e592b~mv2.png" alt="Garmin" title="Garmin" loading="lazy" /></span><span class="cta-chip-label">Garmin</span></span>
                  <span class="cta-chip"><span class="cta-chip-tile" style="background:#000"><img src="https://static.wixstatic.com/media/273a63_874a026381ad469698b84e11a2736609~mv2.png" alt="WHOOP" title="WHOOP" loading="lazy" /></span><span class="cta-chip-label">WHOOP</span></span>
                  <span class="cta-chip"><span class="cta-chip-tile"><img src="https://static.wixstatic.com/media/273a63_e7e3c05ed0bc4cec8f456cd7f995e70b~mv2.png" alt="Polar" title="Polar" loading="lazy" /></span><span class="cta-chip-label">Polar</span></span>
                  <span class="cta-chip"><span class="cta-chip-tile"><img src="https://static.wixstatic.com/media/273a63_3f4fd0ee0a0d42dd9eecbeba00b8493e~mv2.png" alt="Google Health" title="Google Health" loading="lazy" /></span><span class="cta-chip-label">Google</span></span>
                  <span class="cta-chip"><span class="cta-chip-tile"><img src="https://static.wixstatic.com/media/273a63_0c0e48cc065d4ee3bf506f6d47440518~mv2.png" alt="Health Connect" title="Health Connect" loading="lazy" /></span><span class="cta-chip-label">Health</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('kygo-final-cta', KygoFinalCta);

/* ========================================
   KYGO WORKS EVERYWHERE
   Tag: kygo-works-everywhere
   Three platform tiles (iPhone, Android, Web) plus the one-account,
   one-plan line. Sits between the feature sections and the final CTA.
======================================== */
class KygoWorksEverywhere extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  connectedCallback() {
    __ensureKygoCta();
    this.render();
    this._io = __revealOnScroll(Array.from(this.shadowRoot.querySelectorAll('.we-reveal')));
    __seo(this, 'Kygo works everywhere. iPhone: log by photo, voice, or barcode and connect Apple Health for Apple Watch sleep, HRV, and recovery. Android: the same logging and correlations, with Health Connect for Samsung, Google Fit, and Pixel Watch. Web at app.kygo.app: log and read your correlations on a full-size screen, and connect Oura, Garmin, Fitbit, WHOOP, and Polar straight from the browser with nothing to install. One account and one plan cover all three, so what you log on one shows up on the others.');
  }
  disconnectedCallback() {
    if (this._io) this._io.disconnect();
  }
  render() {
    const tiles = [
      {
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10.5 18.5h3"/></svg>',
        name: 'iPhone',
        line: 'Log by photo, voice, or barcode, and pull Apple Watch sleep, HRV, and recovery in through Apple Health.'
      },
      {
        icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 9v7a1 1 0 001 1h1v3a1 1 0 002 0v-3h4v3a1 1 0 002 0v-3h1a1 1 0 001-1V9H6zM4.5 9A1.5 1.5 0 003 10.5v4a1.5 1.5 0 003 0v-4A1.5 1.5 0 004.5 9zm15 0a1.5 1.5 0 00-1.5 1.5v4a1.5 1.5 0 003 0v-4A1.5 1.5 0 0019.5 9zM15.5 4.2l1-1.4a.3.3 0 00-.5-.35l-1.1 1.53a5.9 5.9 0 00-3.8 0L9.99 2.45a.3.3 0 00-.5.35l1 1.4A5.28 5.28 0 006 8.2h12a5.28 5.28 0 00-2.5-4zM9.5 6.4a.6.6 0 110-1.2.6.6 0 010 1.2zm5 0a.6.6 0 110-1.2.6.6 0 010 1.2z"/></svg>',
        name: 'Android',
        line: 'The same logging and the same correlations, with Health Connect covering Samsung, Google Fit, and Pixel Watch.'
      },
      {
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>',
        name: 'Web',
        line: 'Read your correlations on a full-size screen at app.kygo.app, and connect Oura, Garmin, Fitbit, WHOOP, and Polar right in the browser.'
      }
    ].map(t => `
      <article class="we-tile we-reveal">
        <span class="we-icon">${t.icon}</span>
        <h3>${t.name}</h3>
        <p>${t.line}</p>
      </article>`).join('');

    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        :host{--dark:#0F172A;--light:#F1F5F9;--green:#22C55E;--green-dark:#16A34A;--gray-600:#475569;--border:#E2E8F0;display:block;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;background:var(--light);color:var(--dark);line-height:1.6}
        .we{padding:clamp(56px,7vw,88px) 20px}
        .container{max-width:1100px;margin:0 auto}
        .we-head{text-align:center;max-width:640px;margin:0 auto 40px}
        .we-pill{display:inline-flex;align-items:center;gap:8px;background:rgba(34,197,94,.1);color:#166534;border:1px solid rgba(34,197,94,.25);padding:6px 14px;border-radius:999px;font-family:'Space Grotesk',sans-serif;font-size:12px;font-weight:600;margin-bottom:16px}
        .we-pill .dot{width:6px;height:6px;border-radius:50%;background:var(--green)}
        h2{font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:clamp(26px,4vw,40px);line-height:1.1;letter-spacing:-.02em;margin-bottom:14px}
        h2 span{color:var(--green-dark)}
        .we-sub{color:var(--gray-600);font-size:clamp(15px,1.8vw,17px)}
        .we-grid{display:grid;grid-template-columns:1fr;gap:16px}
        @media(min-width:768px){.we-grid{grid-template-columns:repeat(3,1fr);gap:20px}}
        .we-tile{background:#fff;border:1px solid var(--border);border-radius:20px;padding:26px 22px;opacity:0;transform:translateY(16px);transition:opacity .5s ease,transform .5s ease,border-color .2s ease,box-shadow .2s ease}
        .we-tile.reveal{opacity:1;transform:none}
        .we-tile:hover{border-color:rgba(34,197,94,.4);box-shadow:0 12px 28px -18px rgba(15,23,42,.4)}
        .we-icon{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;background:rgba(34,197,94,.1);color:var(--green-dark);margin-bottom:14px}
        .we-icon svg{width:22px;height:22px}
        .we-tile h3{font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:19px;margin-bottom:8px}
        .we-tile p{color:var(--gray-600);font-size:15px;line-height:1.6}
        .we-note{margin-top:28px;text-align:center;color:var(--gray-600);font-size:15px;line-height:1.6}
        .we-note b{color:var(--dark);font-weight:600}
        .we-cta{margin-top:24px;display:flex;justify-content:center}
        @media(prefers-reduced-motion:reduce){.we-tile{opacity:1;transform:none;transition:none}}
      </style>
      <section class="we">
        <div class="container">
          <div class="we-head we-reveal">
            <div class="we-pill"><span class="dot"></span> Works everywhere</div>
            <h2>Your data follows you, <span>phone to browser</span></h2>
            <p class="we-sub">Start on whichever screen is in front of you. Kygo keeps the same food log, the same wearable connections, and the same correlations on all of them.</p>
          </div>
          <div class="we-grid">${tiles}</div>
          <p class="we-note we-reveal"><b>One account and one plan cover all three.</b> Sign up once and iPhone, Android, and the web app are included, so nothing is bought twice and nothing has to be re-entered.</p>
          <div class="we-cta">
            <kygo-cta slug="home-platforms" surface="home" note="7-day free trial, then $49.99/year. Cancel anytime."></kygo-cta>
          </div>
        </div>
      </section>
    `;
  }
}
customElements.define('kygo-works-everywhere', KygoWorksEverywhere);

/* ========================================
   KYGO HOME REPORT
   Tag: kygo-home-report
   The shared <kygo-report-card surface="home"> (kygo-report-card.js), the
   same email-capture card the blog posts and tool pages use. Sits directly
   above the FAQ (see kygo-home order). GA4: email_subscribe with source
   report-home-home; a click on the cover is gate_home.
======================================== */
class KygoHomeReport extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  connectedCallback() {
    if (!customElements.get('kygo-report-card') && !document.querySelector('script[data-kygo-report-card-loader]')) {
      const s = document.createElement('script');
      s.src = 'https://kygo-health.github.io/kygo-elements/kygo-report-card.js';
      s.setAttribute('data-kygo-report-card-loader', '');
      s.async = true;
      document.head.appendChild(s);
    }
    this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;background:#fff}
        .hr{padding:clamp(24px,4vw,48px) 20px 0}
        .hr-inner{max-width:1100px;margin:0 auto}
        kygo-report-card{display:block}
      </style>
      <section class="hr" aria-label="Free report">
        <div class="hr-inner">
          <kygo-report-card surface="home" slug="home"></kygo-report-card>
        </div>
      </section>`;
    __seo(this, 'Free report: The State of Wearable Accuracy 2026. Every brand\'s result on all 11 metrics from 71 peer-reviewed validation studies, plus brand profiles and a buyer\'s guide. Enter your email to get the PDF free.');
  }
}
customElements.define('kygo-home-report', KygoHomeReport);

/* ========================================
   KYGO HOME (single-embed wrapper)
   Tag: kygo-home
   Renders all homepage sections in order so the page needs only ONE Wix
   custom-element embed (one URL to bump on each push) instead of many.
   Sections are appended to LIGHT DOM so each one's __seo text stays
   crawlable and its structured data still injects normally. Each section
   uses its built-in defaults (no per-section Wix settings are forwarded).
   Each child also gets id=tag so in-page anchors (e.g. the hero's
   "See how it works" → #kygo-insights-steps) resolve within the light DOM.
   Page order: Hero → Stats → Why Kygo → How it works → Correlations →
   Features Users Love → Testimonials → Inline CTA → Works Everywhere → Report → FAQ →
   Final CTA → Founder.
======================================== */
// Wix also hands the page's seoMarkup (the crawler copy of this page, seo/kygo-home.html) to the
// browser as plain children of <kygo-home>. The shadow-DOM components hide such children for free;
// kygo-home renders in light DOM, so hide everything except its own sections (id="kygo-...").
// Added at script load, not in connectedCallback, so it is in place before Wix hydrates the page.
if (!document.querySelector('style[data-kygo-home-seo]')) {
  const s = document.createElement('style');
  s.setAttribute('data-kygo-home-seo', '');
  s.textContent = 'kygo-home > :not([id^="kygo-"]) { display: none !important; }';
  document.head.appendChild(s);
}

class KygoHome extends HTMLElement {
  connectedCallback() {
    if (this._mounted) return;
    this._mounted = true;
    [
      'kygo-hero-section',
      'kygo-social-proof-section',
      'kygo-problem-section',
      'kygo-insights-steps',
      'kygo-correlations-overview',
      'kygo-features-users-love',
      'kygo-founder',
      'kygo-testimonials',
      'kygo-inline-cta',
      'kygo-works-everywhere',
      'kygo-home-report',
      'kygo-faq',
      'kygo-final-cta'
    ].forEach(tag => {
      const el = document.createElement(tag);
      el.id = tag;
      this.appendChild(el);
    });
  }
}
customElements.define('kygo-home', KygoHome);

/* ========================================
   BUNDLE COMPLETE
   All 11 elements registered:
   - kygo-hero-section
   - kygo-social-proof-section
   - kygo-problem-section
   - kygo-insights-steps
   - kygo-correlations-overview
   - kygo-features-users-love
   - kygo-testimonials
   - kygo-inline-cta
   - kygo-faq
   - kygo-final-cta
   - kygo-founder
   Plus kygo-home — a wrapper that renders all 11 as a single embed.
======================================== */
