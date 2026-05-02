const btnOne = document.querySelector('.btnOne');
const btnTwo = document.querySelector('.btnTwo');
const btnThree = document.querySelector('.btnThree');
const btnFour = document.querySelector('.btnFour');
const btnFive = document.querySelector('.btnFive');
const btnSix = document.querySelector('.btnSix');

const btnOneRemove = document.querySelector('.btnOneRemove');
const btnTwoRemove = document.querySelector('.btnTwoRemove');
const btnThreeRemove = document.querySelector('.btnThreeRemove');
const btnFourRemove = document.querySelector('.btnFourRemove');
const btnFiveRemove = document.querySelector('.btnFiveRemove');
const btnSixRemove = document.querySelector('.btnSixRemove');

btnOneRemove.addEventListener('click', () => {
    imageOne.style.display = 'none';
});

btnTwoRemove.addEventListener('click', () => {
    imageTwo.style.display = 'none';
});

btnThreeRemove.addEventListener('click', () => {
    imageThree.style.display = 'none';
});

btnFourRemove.addEventListener('click', () => {
    imageFour.style.display = 'none';
});

btnFiveRemove.addEventListener('click', () => {
    imageFive.style.display = 'none';
});

btnSixRemove.addEventListener('click', () => {
    imageSix.style.display = 'none';
});

const imageOne = document.querySelector('.imageOne');
const imageTwo = document.querySelector('.imageTwo');
const imageThree = document.querySelector('.imageThree');
const imageFour = document.querySelector('.imageFour');
const imageFive = document.querySelector('.imageFive');
const imageSix = document.querySelector('.imageSix');

btnOne.addEventListener('click', () => {
    imageOne.style.display = 'block';
});

btnTwo.addEventListener('click', () => {
    imageTwo.style.display = 'block';
});

btnThree.addEventListener('click', () => {
    imageThree.style.display = 'block';
});

btnFour.addEventListener('click', () => {
    imageFour.style.display = 'block';
});

btnFive.addEventListener('click', () => {
    imageFive.style.display = 'block';
});

btnSix.addEventListener('click', () => {
    imageSix.style.display = 'block';
});