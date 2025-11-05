let dataArray

fetch('data.json') // Get data file
    .then(gotResponse => gotResponse.json()) // Parse .json file
    .then(nowDataArray => {
        dataArray = nowDataArray;
        
        // Add the name to the each cards in grid
        const cardsName = document.querySelectorAll(".card-name");
        cardsName.forEach((cards, index) => {
            cards.textContent = dataArray[index].name;
        });

        // Fill the description in each of the cards in grid
        const cardsAbout = document.querySelectorAll(".card-about");
        cardsAbout.forEach((cards, index) => {
            cards.textContent = dataArray[index].description;
        });

        // Add Images to each cards
        const cardsImage = document.querySelectorAll(".card-image");
        cardsImage.forEach((cards, index) => {
            const img = document.createElement('img');
            img.src = dataArray[index].logo;
            cards.appendChild(img);
        });

    })
    // To catch error if something goes wrong and we cant get the data from json file
    .catch(nowDataArray => {
        console.error('unable to get the file in data.json either file is deleted or renamed. ooops!', nowDataArray)
    })


    // Function to create cards by cloning the exixting one
function createBoxes() {
    const card = document.querySelector(".card-main");
    const moreDiv = document.querySelector("main");

    // copy card and clone it until 12 cards
    for (let i = 0; i < 11; i++) {
        const addMore = card.cloneNode(true);

        // Adds show all function to button named 'All'
        const showCard = document.querySelector('.show-all');
        showCard.addEventListener('click', () => {
        showCard.closest('main').style.display = 'block';
  })    
            
    


  // Select the button inside the clone
  const button = addMore.querySelector('.remove');

  // Attach event listener with a confirm dialogue to the cloned button
  button.addEventListener('click', () => {
 if (window.confirm('Are your sure you want to remove selected card')){
     button.closest('.card-main').style.display = 'none';
 } else {
    alert("You cancelled")
 }
  });

  // this create card element on page
    moreDiv.appendChild(addMore);

}}

// called function to create cards when script is loaded
 createBoxes()


 // function to show only checked cards on button named Active 
        const hideBtn = document.querySelector('.show-active');
      hideBtn.addEventListener('click',showActive);
        function showActive (){
        const checkedCards = document.querySelectorAll('.card-main');
          checkedCards.forEach(Card => {
            const inputCheck = document.querySelector('.switch-check');
            
             if (inputCheck.checked) {
                Card.style.display = 'block';
            } else {
                Card.style.display = 'none';
            }
          
    })};


 // Removes a card from the page by adding function to remove button
//  const removeBtn = document.querySelector(".remove");
//  removeBtn.addEventListener("click",removeCard)
    
//  function removeCard(){
//         const card = document.querySelector('.card-main');
//                 card.style.display = "none";
  
//     }



// Add function to show all card extentions with a button 'All'
const showBtn = document.querySelector('.show-all');
      showBtn.addEventListener('click',showAll);

      function showAll (){
        showBtn.style.backgroundColor = "red";
         const takeCards = document.querySelectorAll(".card-main");
         takeCards.forEach(takeCards => {
     // check if each cards elements display value is not visible      
if (getComputedStyle(takeCards).display === "none") {
    takeCards.style.display = "block";
}
});
            
        };


      
        // functions to change theme of the whole page
        const themeBtn = document.querySelector(".theme-switch");
        
        // functions of dark colors for the page
        function changeTheme1(){
            const moon = document.querySelector('#switcher');
            moon.src = "assets/images/icon-moon.svg";
            document.querySelector('.theme-switch').classList.toggle('switch-light');
            const logoDark = document.querySelector('#logo');
            logoDark.src = "assets/images/logo-black.svg";
            document.querySelector('body').classList.toggle('light');
            document.querySelector('header').classList.toggle('header');
            document.querySelectorAll('.btn-container > button').forEach(mainBtn => {
            mainBtn.classList.toggle('bright');});
            document.querySelectorAll('p').forEach(aboutP => {
            aboutP.classList.toggle('about-color');});
            document.querySelectorAll('.remove').forEach(btn => {
            btn.classList.toggle('dark');});
            document.querySelectorAll('.card-main').forEach(card => {
            card.classList.toggle('card-dark');
            });
            themeBtn.onclick = changeTheme2;
        }

        // functions for the light colors of page
        function changeTheme2(){
            const moon = document.querySelector('#switcher');
            moon.src = "assets/images/icon-sun.svg";
            document.querySelector('.theme-switch').classList.toggle('switch-light');
            const logoDark = document.querySelector('#logo');
            logoDark.src = "assets/images/logo.svg";
            document.querySelector('body').classList.toggle('light');
            document.querySelector('header').classList.toggle('header');
            document.querySelectorAll('.btn-container > button').forEach(mainBtn => {
            mainBtn.classList.toggle('bright');});
            document.querySelectorAll('p').forEach(aboutP => {
            aboutP.classList.toggle('about-color');});
            document.querySelectorAll('.remove').forEach(btn => {
            btn.classList.toggle('dark');});
            document.querySelectorAll('.card-main').forEach(card => {
            card.classList.toggle('card-dark');});
            themeBtn.onclick = changeTheme1;
        }
         // To initiate theme change function when theme switch button is clicked
         themeBtn.onclick = changeTheme1;

