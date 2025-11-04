
const items = document.querySelectorAll('.item');
let index = 0;
let interval;

function showSlide(i) {
  items.forEach((item, idx) => {
    item.classList.remove('active');
    if (idx === i) item.classList.add('active');
  });
}

document.getElementById('next').onclick = () => {
  index = (index + 1) % items.length;
  showSlide(index);
  resetAutoPlay();
};

document.getElementById('prev').onclick = () => {
  index = (index - 1 + items.length) % items.length;
  showSlide(index);
  resetAutoPlay();
};

function startAutoPlay() {
  interval = setInterval(() => {
    index = (index + 1) % items.length;
    showSlide(index);
  }, 5000);
}

function resetAutoPlay() {
  clearInterval(interval);
  startAutoPlay();
}

showSlide(index);
startAutoPlay();
