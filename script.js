let dogCont = document.querySelector('.dogs-details');

let dogDetailsArr = [];
async function getDogDetails() {
    try {
        let response = await fetch('https://dog.ceo/api/breeds/list/all');
        if (!response.ok) {
            throw new Error('response status is: ', response.status)
        }
        let results = await response.json();

        showDogDetails(results);

    } catch (error) {
        console.log(error)
    }

}
getDogDetails();
let curIndex = 0;
let endIndex = 5;
async function showDogDetails(results) {

    let items = Object.entries(results.message);
    let loadMore = document.querySelector('#loadMore');
    loadMore.addEventListener('click', renderItems)
    function renderItems() {


        if (endIndex >= items.length) {

            return;
        }
        endIndex += 5;
        curIndex += 5;

        console.log(endIndex)
        for (let i = curIndex; i < endIndex; i++) {


            dogDetailsArr.push(items[i])

            let dogName = document.createElement('DIV');
            dogName.className = "card";
            let url = `https://dog.ceo/api/breed/${items[i][0]}/images/random`
            let img = document.createElement('IMG');
            dogName.append(img);
            dogName.append(`${items[i][0]}`);
            dogName.dataset.name = `${items[i][0]}`;
            let sub = document.createElement('DIV');

            sub.innerHTML = `${items[i][1]}`;
            sub.className = 'sub'
            dogName.append(sub);
            fetchImg(url).then(res => img.src = res);

            // let deleteBtn = document.createElement('BUTTON');
            // let deleteCont = document.createElement("DIV");
            // deleteBtn.innerHTML = 'Delete';
            // deleteCont.append(deleteBtn);
            // dogName.append(deleteCont);
            dogCont.append(dogName);
            // deleteBtn.addEventListener('click', function (e) {
            //     e.stopPropagation();
            //     dogName.remove();
            // })



            let cardDetails = document.querySelectorAll('.card');


            cardDetails.forEach(card => {
                card.addEventListener('click', () => {
                    localStorage.setItem('cardDetails', JSON.stringify({ name: card.innerText, image: img.src, subCategory: card.querySelector('.sub').textContent }));
                    window.location.href = 'details.html';
                })
            })

        }
    }

    // Object.entries(results.message).forEach(item => {
    //     dogDetailsArr.push(item)

    //     let dogName = document.createElement('DIV');
    //     dogName.className = "card";
    //     let url = `https://dog.ceo/api/breed/${item[0]}/images/random`
    //     let img = document.createElement('IMG');
    //     dogName.append(img);
    //     dogName.append(`${item[0]}`);
    //     dogName.dataset.name = `${item[0]}`;
    //     let sub = document.createElement('DIV');

    //     sub.innerHTML = `${item[1]}`;
    //     sub.className = 'sub'
    //     dogName.append(sub);
    //     fetchImg(url).then(res => img.src = res);
    //     dogCont.append(dogName);




    //     let cardDetails = document.querySelectorAll('.card');


    //     cardDetails.forEach(card => {
    //         card.addEventListener('click', () => {
    //             localStorage.setItem('cardDetails', JSON.stringify({ name: card.innerText, image: img.src, subCategory: card.querySelector('.sub').textContent }));
    //             window.location.href = 'details.html';
    //         })
    //     })

    // });


}
async function fetchImg(src) {
    let response = await fetch(src);
    let data = await response.json();
    return data.message;
}
const searchBar = document.querySelector('#search');
const dropDown = document.querySelector('.dropdown');
searchBar.addEventListener('input', function () {
    let text = this.value.toLowerCase();

    let filteredArr = dogDetailsArr.filter(val => val.includes(text))



    let cards = document.querySelectorAll('.card');


    cards.forEach(card => {
        let value = card.innerText.toLowerCase();
        if (value.includes(text)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    })
});

let filterName = document.querySelector('.filterName');


filterName.addEventListener('change', function () {
    let cardDet = document.querySelectorAll('.card');
    let cardsArr = Array.from(cardDet)

    if (filterName.value === 'az') {
        cardsArr.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name))
    }
    if (filterName.value === 'za') {
        cardsArr.sort((a, b) => b.dataset.name.localeCompare(a.dataset.name))
    }
    cardsArr.forEach(element => {
        dogCont.append(element)
    })
})

let menuitem = document.querySelectorAll('.menuitem');
let menu = document.querySelector('.menu');
menu.addEventListener('click', function () {

    menuitem.forEach(item => {
        if (item.classList.value.includes('active')) {
            item.classList.remove('active')
        } else {
            item.classList.add('active')
        }

    })
})











