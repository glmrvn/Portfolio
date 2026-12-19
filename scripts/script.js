function changeOpacity(value) {
  link = document.getElementsByClassName('link')
  for(var i = 0, j = link.length; i < j; i++) { 
    link[i].style.opacity = value;
  }
}

window.onscroll = function() {scrollFunction()};
function scrollFunction() {
  var button = document.getElementById("floating-button-cases");
  if (!button) return;
  
  if (document.body.scrollTop > 600 || document.documentElement.scrollTop > 600) {
    button.classList.add("show");
  } else {
    button.classList.remove("show");
  }
  
  if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 500) {
    button.classList.remove("show");
  }
}

// window.onscroll = function() {
//   var video = document.getElementById('my-video');
//   var header = document.getElementById('text-container');
//   if ( window.pageYOffset > 600 ) {
//     video.classList.add("my-video-animation");
//     header.classList.add("text-container-animation");
//     document.querySelector('video').playbackRate = 0.1;
//   } else {
//     video.classList.remove("my-video-animation");
//     header.classList.remove("text-container-animation");
//     document.querySelector('video').playbackRate = 1;
//   }
  
// }

const backLink = document.querySelector('[data-case-back-after]');
const backTrigger = backLink && document.getElementById(backLink.dataset.caseBackAfter);

if (backTrigger) {
    new IntersectionObserver(([entry]) => {
        backLink.hidden = entry.isIntersecting;
    }).observe(backTrigger);
}

const contents = document.querySelector('.case-contents');
const contentsEnd = document.getElementById(contents?.dataset.caseContentsUntil ?? '');
const chapters = Array.from(contents?.querySelectorAll('a[href^="#"]') ?? [], link => ({
    link,
    target: document.getElementById(link.hash.slice(1))
})).filter(chapter => chapter.target);

if (chapters.length) {
    let activeLink = contents.querySelector('[aria-current="location"]');

    function updateContents() {
        if (!contents.getClientRects().length) return;

        if (contentsEnd) {
            const menuBottom = contents.getBoundingClientRect().bottom;
            const endTop = contentsEnd.getBoundingClientRect().top;
            contents.style.visibility = endTop <= menuBottom + 16 ? 'hidden' : '';
        }

        const atPageEnd = scrollY > 0 && Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight;
        let currentLink = chapters[0].link;
        for (const { link, target } of chapters) {
            if (!atPageEnd && target.getBoundingClientRect().top > innerHeight / 4) break;
            currentLink = link;
        }

        if (currentLink === activeLink) return;
        activeLink?.removeAttribute('aria-current');
        currentLink.setAttribute('aria-current', 'location');
        activeLink = currentLink;
    }

    window.addEventListener('scroll', updateContents, { passive: true });
    window.addEventListener('resize', updateContents);
    window.addEventListener('load', updateContents);
    updateContents();
}
