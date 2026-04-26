// loading animation

function getRandomColor()
{
    return '#' + Math.random().toString(16).slice(-6);
}

//function to set random colors to square
function setRandomColors()
{
    document.querySelector('.color1').style.backgroundColor = getRandomColor();
    document.querySelector('.color2').style.backgroundColor = getRandomColor();
    document.querySelector('.color3').style.backgroundColor = getRandomColor();
}

setRandomColors();
setInterval(setRandomColors, 2000); //every 2 seconds

//show loader for 3 seconds then show content
setTimeout(() => {
    document.querySelector('.loader-container').style.display = 'none';
    document.querySelectorAll('.item').forEach(e => e.style.opacity ='1');
},3000);





// allow for selection of image to trigger modal view 

const items = document.querySelectorAll('.item');

items.forEach(item => {
    item.title = 'Click to Enlarge';
    item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        //create the modal div
        const modal = document.createElement('div');
        modal.classList.add('modal');
        //create the image element
        const imgElement = document.createElement('img');
        imgElement.src = imgSrc;
        imgElement.alt = 'Enlarged Image';
        //append the imag element to the modal div 
        modal.appendChild(imgElement);
        //add the modal to the body
        document.body.appendChild(modal);
        setTimeout(()=> {
            imgElement.classList.add('reveal');
        },10);
        //remove the modal when its clicked
        modal.addEventListener('click',() => {
            imgElement.classList.remove('reveal');
            setTimeout(() => {
                modal.remove();
            },300);
            
        });
    });
});

















// function to check if page is scrolled and adjust the logo size
function checkScroll()
{
    const navbar = document.getElementById('navbar');
    const logo = document.getElementById('logo');

    let scrollPosition = window.scrollY;

    // add/remove 'scrolled' class based on scroll position
    if(scrollPosition > 20){
        navbar.classList.add('scrolled');
    }else{
        navbar.classList.remove('scrolled');
    }
    //calculate new font size based on scroll position 
    let newSize = 3 - (scrollPosition * 0.03); // decrease by 0.03rem for every 1px scrolled 

    //clamping the font size between 1.5rem and 3rem
    newSize = Math.max(1.5, newSize);
    newSize = Math.min(3, newSize);

    logo.style.fontSize = newSize + 'rem';

}

//event Listener for scroll event
window.addEventListener('scroll',checkScroll);
