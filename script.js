
const reviews = [
  {
    id: 1,
    name: 'Alex Carter',
    job: 'Product Manager',
    img: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: "The new dashboard is intuitive and saves me hours every week. Highly recommend for teams!",
    stars: 5
  },
  {
    id: 2,
    name: 'Priya Singh',
    job: 'UX Designer',
    img: 'https://randomuser.me/api/portraits/women/65.jpg',
    text: "I love the clean interface and the dark mode option. It feels modern and easy to use.",
    stars: 4
  },
  {
    id: 3,
    name: 'Miguel Alvarez',
    job: 'Developer',
    img: 'https://randomuser.me/api/portraits/men/76.jpg',
    text: "Integration with other tools is seamless. The API docs could be improved though.",
    stars: 3
  },
  {
    id: 4,
    name: 'Sophie Dubois',
    job: 'QA Engineer',
    img: 'https://randomuser.me/api/portraits/women/44.jpg',
    text: "Bug tracking is much easier now. The notifications are helpful and not overwhelming.",
    stars: 5
  },
  {
    id: 5,
    name: 'You',
    job: 'Site Visitor',
    img: 'https://randomuser.me/api/portraits/lego/1.jpg',
    text: "Add your own review and let us know what you think!",
    stars: 4
  }
];


const img = document.getElementById('person-img');
const author = document.getElementById('author');
const job = document.getElementById('job');
const info = document.getElementById('info');
const starsDiv = document.getElementById('stars');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const randomBtn = document.querySelector('.random-btn');
const addReviewBtn = document.getElementById('add-review-btn');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('close-modal');
const submitReview = document.getElementById('submit-review');
const toggleMode = document.getElementById('toggle-mode');

// set starting item
let currentItem = 0;

// show person based on item
function showPerson(index) {
  const item = reviews[index];
  img.src = item.img;
  author.textContent = item.name;
  job.textContent = item.job;
  info.textContent = item.text;
  starsDiv.innerHTML = '★'.repeat(item.stars) + '☆'.repeat(5 - item.stars);
  document.getElementById('review-card').classList.add('fade');
  setTimeout(() => {
    document.getElementById('review-card').classList.remove('fade');
  }, 300);
}

// load initial item
window.addEventListener('DOMContentLoaded', () => showPerson(currentItem));

// show next person
nextBtn.addEventListener('click', () => {
  currentItem = (currentItem + 1) % reviews.length;
  showPerson(currentItem);
});
// show prev person
prevBtn.addEventListener('click', () => {
  currentItem = (currentItem - 1 + reviews.length) % reviews.length;
  showPerson(currentItem);
});
// show random person
randomBtn.addEventListener('click', () => {
  let rand;
  do {
    rand = Math.floor(Math.random() * reviews.length);
  } while (rand === currentItem);
  currentItem = rand;
  showPerson(currentItem);
});
// open add review modal
addReviewBtn.addEventListener('click', () => {
  modal.style.display = 'flex';
});
// close modal
closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});
// submit new review
submitReview.addEventListener('click', () => {
  const name = document.getElementById('new-name').value.trim();
  const job = document.getElementById('new-job').value.trim();
  const imgUrl = document.getElementById('new-img').value.trim() || 'https://randomuser.me/api/portraits/lego/2.jpg';
  const text = document.getElementById('new-text').value.trim();
  const stars = parseInt(document.getElementById('new-stars').value, 10);

  if (name && job && text) {
    reviews.push({
      id: reviews.length + 1,
      name,
      job,
      img: imgUrl,
      text,
      stars
    });
    currentItem = reviews.length - 1;
    showPerson(currentItem);
    modal.style.display = 'none';
    document.getElementById('new-name').value = '';
    document.getElementById('new-job').value = '';
    document.getElementById('new-img').value = '';
    document.getElementById('new-text').value = '';
    document.getElementById('new-stars').value = '5';
  }
});
// close modal when clicking outside of it
window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = 'none';
  }
};

toggleMode.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleMode.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

const style = document.createElement('style');
style.innerHTML = `
  .fade { animation: fadeIn 0.3s; }
  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.98);}
    to { opacity: 1; transform: scale(1);}
  }
`;
document.head.appendChild(style);
