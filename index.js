const cardList = document.querySelector('.card__list');
const select = document.querySelector('.select');
let heroArr;
let moviesArr = [];

const createCard = (dataList) => {
  const cardTemplate = document.querySelector('#card-template').content;
  const cardItem = cardTemplate.querySelector('.card__item').cloneNode(true);
  const name = cardItem.querySelector('.card__title');
  const race = cardItem.querySelector('.card__race');
  const gender = cardItem.querySelector('.card__gender');
  const birth = cardItem.querySelector('.card__birth');
  const death = cardItem.querySelector('.card__death');
  const status = cardItem.querySelector('.card__status');
  const actor = cardItem.querySelector('.card__actor');
  const cardImage = cardItem.querySelector('.card__image');
  const tag = cardItem.querySelector('.card__tag');

  actor.textContent = dataList.actors;
  birth.textContent = dataList.birthDay;
  death.textContent = dataList.deathDay;
  gender.textContent = dataList.gender;
  name.textContent = dataList.name;
  cardImage.src = dataList.photo;
  race.textContent = dataList.species;
  status.textContent = dataList.status;
  tag.textContent = dataList.movies;

  return cardItem;
};

fetch('./dbHeroes.json')
  .then((data) => data.json())
  .then((cardListApi) => {
    heroArr = cardListApi;
    heroArr.forEach((item) => {
      cardList.append(createCard(item));
      if (item.movies) {
        moviesArr.push(...item.movies);
      }
    });
  })
  .then(() => {
    const uniqueArr = Array.from(new Set(moviesArr));
    uniqueArr.forEach((option) => {
      select.add(new Option(option));
    });
    select.addEventListener('change', () => {
      const filteredHeroes = heroArr.filter((item) => {
        return item.movies?.includes(select.value);
      });
      cardList.innerHTML = '';
      filteredHeroes.forEach((filteredItem) => {
        cardList.append(createCard(filteredItem));
      });
    });
  })
  .catch((error) => console.log(error.message));
