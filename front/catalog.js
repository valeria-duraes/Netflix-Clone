const cards = document.querySelector('.cards');
const arrowL = document.querySelector('.arrow-l');
const arrowR = document.querySelector('.arrow-r');

arrowL.addEventListener('click', () => {
    cards.scrollLeft -= 300
    console.log('Clicou no L');
});

arrowR.addEventListener('click',  () => {
    cards.scrollLeft += 300
    console.log('Clicou no R');
});

const movies = [
    {
        title: 'SuperGirl',
        description: 'SuperGirl TV Show description',
        img: ''
    },
    {
        title: 'SuperMan',
        description: 'SuperMan Movie description',
        img: ''
    },
    {
        title: 'SmallVille',
        description: 'SmallVille TV Show description',
        img: ''
    }
]

