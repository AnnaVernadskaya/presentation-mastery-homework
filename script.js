'use strict';

const steps = [
  {
    title: 'Что вы заметили первым?',
    description: 'Посмотрите на анонс. Понятно ли, чему посвящены занятия и как записаться?',
  },
  {
    title: 'Главная мысль становится заметной',
    description: 'Крупный заголовок задаёт визуальную иерархию. Теперь тему занятий легче заметить.',
  },
  {
    title: 'Главное можно прочитать быстрее',
    description: 'Заменяем длинный абзац кратким описанием и выносим ключевые условия отдельно.',
  },
  {
    title: 'Изображение поддерживает смысл',
    description: 'Убираем отвлекающую фотографию гитары и оставляем один крупный кадр из мастерской.',
  },
  {
    title: 'Важные сведения легко найти',
    description: 'Расписание становится контрастнее и выравнивается по общему левому краю.',
  },
  {
    title: 'Теперь понятно, как записаться',
    description: 'Цветовая плашка выделяет следующий шаг. Все пять исправлений выполнены!',
  },
];

const template = document.querySelector('#poster-template');
const livePoster = document.querySelector('#live-poster');
const stepButtons = [...document.querySelectorAll('[data-step]')];
const previousButton = document.querySelector('#previous');
const nextButton = document.querySelector('#next');
const restartButton = document.querySelector('#restart');
const meter = document.querySelector('#meter');
let currentStep = 0;
let comparing = false;

function createPoster(container) {
  container.append(template.content.cloneNode(true));
  return container.querySelector('.poster');
}

function updatePoster(poster, step) {
  poster.querySelectorAll('[data-fix]').forEach((element) => {
    const fixed = Number(element.dataset.fix) <= step;
    element.classList.toggle('is-fixed', fixed);
    const visible = element.classList.contains('after') ? fixed : !fixed;
    element.setAttribute('aria-hidden', String(!visible));
  });
}

const poster = createPoster(livePoster);

function setStep(step) {
  currentStep = Math.max(0, Math.min(5, step));
  comparing = false;
  updatePoster(poster, currentStep);
  document.querySelector('#progress-label').textContent = currentStep + ' из 5 исправлений';
  meter.style.setProperty('--progress', currentStep * 20 + '%');
  meter.setAttribute('aria-valuenow', String(currentStep));
  stepButtons.forEach((button) => {
    const number = Number(button.dataset.step);
    button.classList.toggle('done', number <= currentStep);    if (number === currentStep) {
      button.setAttribute('aria-current', 'step');
    } else {
      button.removeAttribute('aria-current');
    }
  });
  document.querySelector('#step-title').textContent = steps[currentStep].title;
  document.querySelector('#step-description').textContent = steps[currentStep].description;
  document.querySelector('#canvas-caption').textContent =
    currentStep === 0 ? 'Исходный вариант анонса' :
    currentStep === 5 ? 'Исправленный вариант анонса' :
    'Исправление ' + currentStep + ' из 5';
  previousButton.disabled = currentStep === 0;
  restartButton.disabled = currentStep === 0;
  nextButton.innerHTML = currentStep === 5
    ? 'Сравнить <span aria-hidden="true">↔</span>'
    : 'Исправить <span aria-hidden="true">→</span>';
}

function toggleComparison() {
  comparing = !comparing;
  updatePoster(poster, comparing ? 0 : 5);
  document.querySelector('#canvas-caption').textContent = comparing
    ? 'До исправлений · сравнение'
    : 'После исправлений · сравнение';
  nextButton.innerHTML = comparing
    ? 'Показать результат <span aria-hidden="true">↔</span>'
    : 'Сравнить <span aria-hidden="true">↔</span>';
  document.querySelector('#step-title').textContent = comparing
    ? 'Сравните с исходным вариантом'
    : steps[5].title;
  document.querySelector('#step-description').textContent = comparing
    ? 'Нажмите «Показать результат», чтобы вернуться к исправленному макету.'
    : steps[5].description;
}

stepButtons.forEach((button) => {
  button.addEventListener('click', () => setStep(Number(button.dataset.step)));
});
previousButton.addEventListener('click', () => setStep(currentStep - 1));
nextButton.addEventListener('click', () => {
  if (currentStep === 5) {
    toggleComparison();
  } else {
    setStep(currentStep + 1);
  }
});
restartButton.addEventListener('click', () => setStep(0));
setStep(0);
