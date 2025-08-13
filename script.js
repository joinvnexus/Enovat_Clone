
document.addEventListener('DOMContentLoaded', () => {
    const categories = document.querySelectorAll('.category');
    categories.forEach(category => {
        category.addEventListener('click', () => {
            alert(`Explore ${category.textContent}`);
        });
    });
//cta-buttion
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', () => {
        alert('Sign up as an Envato Author!');
    });
// eraning 
    const earnings = document.querySelectorAll('.earning');
    earnings.forEach(earning => {
        earning.addEventListener('click', () => {
            alert(`Learn more about: ${earning.querySelector('h3').textContent}`);
        });
    });
// tools
    const tools = document.querySelectorAll('.tool');
    tools.forEach(tool => {
        tool.addEventListener('click', () => {
            alert(`Find out more: ${tool.querySelector('h3').textContent}`);
        });
    });
});


document.addEventListener('DOMContentLoaded', function () {
    // Get all category elements
    const categories = document.querySelectorAll('.category');

    // Loop through each category and add a click event listener
    categories.forEach(category => {
        category.addEventListener('click', function () {
            // Hide all content sections
            const contents = document.querySelectorAll('.content');
            contents.forEach(content => {
                content.classList.remove('active');
               // content.style.display = 'none';
            });

            // Get the ID of the clicked category
            const categoryId = category.id;

            // Show the corresponding content
            const contentToShow = document.getElementById(`content-${categoryId}`);
            if (contentToShow) {
                contentToShow.classList.add('active');
                //contentToShow.style.display = 'block';
            }
        });
    });
});
// When the user scrolls down 20px from the top of the document, slide down the navbar
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop >100 || document.documentElement.scrollTop > 100) {
    document.getElementById("main-nav").style.top = "0";
  } else {
    document.getElementById("main-nav").style.top = "-100px";
  }
}

           