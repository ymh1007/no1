(() => {

    let yOffset = 0;
    let prevScrollHeight = 0;
    let currentScene = 0;
    let enterNewScene = false;

    const sceneInfo = [
        {
            type: 'sticky',
            heightNum: 1.95,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-0'),
                video_wrap: document.querySelector('.video-wrap'),
                video: document.querySelector('.main-video'),
                video_left: document.querySelector('.video-left'),
                video_right: document.querySelector('.video-right'),
            },
            values: {
                rect1X: [ 0, 0, { start: 0, end: 0.7 } ],
				rect2X: [ 0, 0, { start: 0, end: 0.7 } ],
            }
        },
        {
            type: 'sticky',
            heightNum: 3,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-1'),
                gift: document.querySelector('.gift-wrap'),
                gift_box: document.querySelector('.gift-box')
            },
            values: {
                gift_box_rotateY: [0, 360, {start: 0.2, end: 0.9}]
            }
        },
        {
            type: 'sticky',
            heightNum: 5,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-2'),
                category_wrap: document.querySelector('.category-wrap'),
                category_1: document.querySelector('.category-1'),
                category_2: document.querySelector('.category-2'),
                category_3: document.querySelector('.category-3'),
                category_4: document.querySelector('.category-4'),
            },
            values: {
                category_1_rotateX: [0, -10, { start: 0.1, end: 0.4 }],
                category_1_scale: [1, 0.8, { start: 0.1, end: 0.4 }],
                category_1_darken: [0, 0.6, { start: 0.3, end: 0.4 }],
                category_2_translateY: [110, 10, { start: 0.2, end: 0.4 }],
                category_2_rotateX: [0, -9, { start: 0.2, end: 0.4 }],
                category_2_scale: [1, 0.9, { start: 0.2, end: 0.4 }],
                category_2_rotateX1: [-9, -10, { start: 0.5, end: 0.6 }],
                category_2_scale1: [0.9, 0.85, { start: 0.5, end: 0.6 }],
                category_2_darken: [0, 0.6, { start: 0.5, end: 0.6 }],
                category_3_translateY: [220, 20, { start: 0.4, end: 0.6 }],
                category_3_rotateX: [0, -9, { start: 0.4, end: 0.6 }],
                category_3_scale: [1, 0.95, { start: 0.4, end: 0.6 }],
                category_3_rotateX1: [-9, -10, { start: 0.6, end: 0.85 }],
                category_3_scale1: [0.95, 0.9, { start: 0.6, end: 0.85 }],
                category_3_darken: [0, 0.6, { start: 0.7, end: 0.85 }],
                category_4_translateY: [330, 30, { start: 0.6, end: 0.85 }],
                category_4_rotateX: [0, -10, { start: 0.6, end: 0.85 }],
                category_4_scale: [1, 0.95, { start: 0.6, end: 0.85 }],
            }
        },
        {
            type: 'sticky',
            heightNum: 2.7,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-3'),
                new_wrap: document.querySelector('.new-wrap'),
                new: document.querySelector('.new-container'),
            },
            values: {
                new_translateX: [0, -140, { start: 0.1, end: 0.7 }]
            }
        },
        {
            type: 'normal',
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-4'),
                library_wrap: document.querySelector('.library-wrap'),
                library_container: document.querySelector('.library-container'),
            }
        }
    ];

    function setLayout(){
        for (let i = 0; i < sceneInfo.length; i++){
            if (sceneInfo[i].type === 'sticky') {
				sceneInfo[i].scrollHeight = sceneInfo[i].heightNum * window.innerHeight;
			} else if (sceneInfo[i].type === 'normal') {
				sceneInfo[i].scrollHeight = sceneInfo[i].objs.container.offsetHeight;
			}
            sceneInfo[i].objs.container.style.height = `${sceneInfo[i].scrollHeight}px`;
        }

        yOffset = window.pageYOffset;
        let totalScrollHeight = 0;
		for (let i = 0; i < sceneInfo.length; i++) {
			totalScrollHeight += sceneInfo[i].scrollHeight;
			if (totalScrollHeight >= yOffset) {
				currentScene = i;
				break;
			}
		}
        document.body.setAttribute('id', `show-scene-${currentScene}`);
    }

    function calcValues(values, currentYOffset){
        let rv;

        const scrollHeight = sceneInfo[currentScene].scrollHeight;
        const scrollRatio = currentYOffset / scrollHeight;

        if(values.length === 3){
            const partScrollStart = values[2].start * scrollHeight;
			const partScrollEnd = values[2].end * scrollHeight;
			const partScrollHeight = partScrollEnd - partScrollStart;

            if (currentYOffset >= partScrollStart && currentYOffset <= partScrollEnd) {
				rv = (currentYOffset - partScrollStart) / partScrollHeight * (values[1] - values[0]) + values[0];
			} else if (currentYOffset < partScrollStart) {
				rv = values[0];
			} else if (currentYOffset > partScrollEnd) {
				rv = values[1];
			}
        } else {
            rv = scrollRatio * (values[1] - values[0]) + values[0];
        }

        return rv;
    }

    function playAnimation(){
        const objs = sceneInfo[currentScene].objs;
		const values = sceneInfo[currentScene].values;
        const currentYOffset = yOffset - prevScrollHeight;
        const scrollHeight = sceneInfo[currentScene].scrollHeight;
        const scrollRatio = currentYOffset / scrollHeight;

        switch (currentScene){
            case 0:
                const widthRatio = window.innerWidth / objs.video.scrollWidth;
				const heightRatio = window.innerHeight / objs.video.scrollHeight;
                let videoScaleRatio;

                if (widthRatio <= heightRatio) {
					videoScaleRatio = heightRatio;
				} else {
					videoScaleRatio = widthRatio;
				}

                const recalculatedInnerWidth = document.body.offsetWidth / videoScaleRatio;

                const whiteRectWidth = recalculatedInnerWidth * 0.15;

                values.rect1X[1] = whiteRectWidth;
                values.rect2X[1] = whiteRectWidth;
                
                objs.video_left.style.left = `-${calcValues(values.rect1X, currentYOffset)}px`;
                objs.video_right.style.right = `-${calcValues(values.rect2X, currentYOffset)}px`;

                break;
            case 1:
                objs.gift_box.style.transform = `rotateY(${calcValues(values.gift_box_rotateY, currentYOffset)}deg)`;

                break;
            case 2:
                sceneInfo[3].objs.new_wrap.classList.add('sticky');
                objs.category_1.style.transform = `rotateX(${calcValues(values.category_1_rotateX, currentYOffset)}deg) scale(${calcValues(values.category_1_scale, currentYOffset)})`;
                objs.category_1.style.backgroundColor = `rgba(0, 0, 0, ${calcValues(values.category_1_darken, currentYOffset)})`;

                if (scrollRatio <= 0.45){
                    objs.category_2.style.transform = `translate3d(0, ${calcValues(values.category_2_translateY, currentYOffset)}%, 0) rotateX(${calcValues(values.category_2_rotateX, currentYOffset)}deg) scale(${calcValues(values.category_2_scale, currentYOffset)})`;
                } else {
                    objs.category_2.style.transform = `translate3d(0, 10%, 0) rotateX(${calcValues(values.category_2_rotateX1, currentYOffset)}deg) scale(${calcValues(values.category_2_scale1, currentYOffset)})`;
                    objs.category_2.style.backgroundColor = `rgba(0, 0, 0, ${calcValues(values.category_2_darken, currentYOffset)})`;
                }

                if (scrollRatio <= 0.65){
                    objs.category_3.style.transform = `translate3d(0, ${calcValues(values.category_3_translateY, currentYOffset)}%, 0) rotateX(${calcValues(values.category_3_rotateX, currentYOffset)}deg) scale(${calcValues(values.category_3_scale, currentYOffset)})`;
                } else {
                    objs.category_3.style.transform = `translate3d(0, 20%, 0) rotateX(${calcValues(values.category_3_rotateX1, currentYOffset)}deg) scale(${calcValues(values.category_3_scale1, currentYOffset)})`;
                    objs.category_3.style.backgroundColor = `rgba(0, 0, 0, ${calcValues(values.category_3_darken, currentYOffset)})`;
                }

                objs.category_4.style.transform = `translate3d(0, ${calcValues(values.category_4_translateY, currentYOffset)}%, 0) rotateX(${calcValues(values.category_4_rotateX, currentYOffset)}deg) scale(${calcValues(values.category_4_scale, currentYOffset)})`;

                break;
            case 3:
                objs.new.style.transform = `translateX(${calcValues(values.new_translateX, currentYOffset)}%)`;
                sceneInfo[4].objs.library_container.classList.remove('library-on');

                if (scrollRatio >= 0.7){
                    objs.new_wrap.classList.remove('sticky');
                    objs.new_wrap.style.paddingTop = `${scrollHeight * 0.7}px`;
                    sceneInfo[4].objs.library_wrap.style.display = 'block';
                } else {
                    objs.new_wrap.classList.add('sticky');
                    objs.new_wrap.style.paddingTop = 0;
                    sceneInfo[4].objs.library_wrap.style.display = 'none';
                }

                break;
            case 4:
                objs.library_container.classList.add('library-on');

                break;
        }
    }

    function scrollLoop(){
        enterNewScene = false;
        prevScrollHeight = 0;
        for (let i = 0; i < currentScene; i++) {
			prevScrollHeight += sceneInfo[i].scrollHeight;
		}

        if (yOffset < prevScrollHeight + sceneInfo[currentScene].scrollHeight) {
			document.body.classList.remove('scroll-effect-end');
		}

        if (yOffset > prevScrollHeight + sceneInfo[currentScene].scrollHeight){
            enterNewScene = true;
            if (currentScene === sceneInfo.length -1) {
                document.body.classList.add('scroll-effect-end');
            }
            if (currentScene < sceneInfo.length -1) {
                currentScene++;
            }
            document.body.setAttribute('id', `show-scene-${currentScene}`);
        }

        if (yOffset < prevScrollHeight){
            enterNewScene = true;
            if (currentScene === 0) return;
            currentScene--;
            document.body.setAttribute('id', `show-scene-${currentScene}`);
        }

        if (enterNewScene) return;

        playAnimation();
    }

    const mainVideo = document.querySelector('.main-video');

    if (window.innerWidth <= 480) {
        mainVideo.src = 'images/video/main_m.mp4';
    } else {
        mainVideo.src = 'images/video/main.mp4';
    }

    window.addEventListener('load', () => {
        let roller = document.querySelector('.move-text1');
        let clone = roller.cloneNode(true);
        roller.id = 'roller1';
        clone.id = 'roller2'
        document.querySelector('.move-text').appendChild(clone);
        roller.classList.add('original');
        clone.classList.add('clone');

        document.body.classList.remove('before-load');

        setLayout();

        let tempYOffset = yOffset;
		let tempScrollCount = 0;
		if (yOffset > 0) {
			let siId = setInterval(() => {
				window.scrollTo(0, tempYOffset);
				tempYOffset -= 5;
	
				if (tempScrollCount > 20) {
					clearInterval(siId);
				}
				tempScrollCount++;
			}, 20);
		}

        const widthRatio = window.innerWidth / sceneInfo[0].objs.video.scrollWidth;
        const heightRatio = window.innerHeight / sceneInfo[0].objs.video.scrollHeight;
        let videoScaleRatio;

        if (widthRatio <= heightRatio) {
            videoScaleRatio = heightRatio;
        } else {
            videoScaleRatio = widthRatio;
        }

        const recalculatedInnerWidth = document.body.offsetWidth / videoScaleRatio;
        const whiteRectWidth = recalculatedInnerWidth * 0.15;

        sceneInfo[0].objs.video_left.style.width = `${parseInt(whiteRectWidth)}px`;
        sceneInfo[0].objs.video_left.style.height = `${sceneInfo[0].objs.video.scrollHeight}px`;
        sceneInfo[0].objs.video_right.style.width = `${parseInt(whiteRectWidth)}px`;
        sceneInfo[0].objs.video_right.style.height = `${sceneInfo[0].objs.video.scrollHeight}px`;

        window.addEventListener('scroll', () => {
            yOffset = window.pageYOffset;
            scrollLoop();
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) {
                window.location.reload();
            }
        });

        window.addEventListener('orientationchange', () => {
            scrollTo(0, 0);
            setTimeout(() => {
                window.location.reload();
            }, 500);
        });
    });
})();