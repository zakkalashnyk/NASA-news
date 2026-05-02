const newsContainer = document.getElementById('news-container');
const loadMoreBtn = document.getElementById('load-more-btn');

let startingIndex = 0;
let endingIndex = 8;
let newsDataArr = [];

fetch('https://api.spaceflightnewsapi.net/v4/articles')
	.then((res) => res.json())
	.then((data) => {
		newsDataArr = data.results;
		displayNews(newsDataArr.slice(startingIndex, endingIndex));
	})
	.catch(() => {
		newsContainer.innerHTML = '<p class="error-msg">Error loading news</p>';
	});

const fetchMoreNews = () => {
	startingIndex += 8;
	endingIndex += 8;

	displayNews(newsDataArr.slice(startingIndex, endingIndex));
	if (newsDataArr.length <= endingIndex) {
		loadMoreBtn.disabled = true;
		loadMoreBtn.style.cursor = 'not-allowed';
		loadMoreBtn.textContent = 'No more data to load';
	}
};

const displayNews = (articles) => {
	articles.forEach(({ title, image_url, url, summary }, index) => {
		newsContainer.innerHTML += `
      <div id="${index}" class="user-card">
        <h2 class="news-name">${title}</h2>
        <img class="user-img" src="${image_url}" alt="news image">
        <div class="orange-divider"></div>
        <p class="bio">
          ${summary.length > 80 ? summary.slice(0, 80) + '...' : summary}
        </p>
        <a class="news-link" href="${url}" target="_blank">
          Read full article
        </a>
      </div>
    `;
	});
};

loadMoreBtn.addEventListener('click', fetchMoreNews);
