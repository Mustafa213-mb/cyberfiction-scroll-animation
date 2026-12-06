function pageAnimation(){
  gsap.to("#page1",{
  scrollTrigger:{
    trigger:`#page1`,
    start:`top top`,
    end:`bottom top`,
    pin:true,
    scroller:`#main`
  }
})
gsap.to("#page2",{
  scrollTrigger:{
    trigger:`#page2`,
    start:`top top`,
    end:`bottom top`,
    pin:true,
    scroller:`#main`
  }
})
gsap.to("#page3",{
  scrollTrigger:{
    trigger:`#page3`,
    start:`top top`,
    end:`bottom top`,
    pin:true,
    scroller:`#main`
  }
})
}
// pageAnimation();

const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d")

const frames = {
  currentIndex: 0,
  maxIndex: 300
};

let imagesLoaded = 0;
const images = [];

function preloadImages() {
  for (var i = 1; i <= frames.maxIndex; i++) {
    const imageUrl = `./frames/male${i.toString().padStart(4, "0")}.png`
    const img = new Image();
    img.src = imageUrl;
    img.onload = () => {
      imagesLoaded++;
      if (imagesLoaded === frames.maxIndex) {
        loadImage(frames.currentIndex);
        startAnimation();
      }
    }
    images.push(img);
  }
  function loadImage(index) {
    if (index >= 0 && index <= frames.maxIndex) {
      const img = images[index];

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const scaleX = canvas.width / img.width;
      const scaleY = canvas.height / img.height;
      const scale = Math.max(scaleX, scaleY);

      const newWidth = img.width * scale;
      const newHeight = img.height * scale;

      const offsetX = (canvas.width - newWidth) / 2;
      const offsetY = (canvas.height - newHeight) / 2;

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(img, offsetX, offsetY, newWidth, newHeight);
      frames.currentIndex = index;
      console.log(index);

    }
  }
  function startAnimation() {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#page",
        start: "top top",
        end: "bottom+=3000 top",
        scrub: 3
      }
    })
    tl.to(frames, {
      currentIndex: frames.maxIndex,
      onUpdate: function () {
        loadImage(Math.floor(frames.currentIndex))
      }
    })
  }
}
preloadImages();