const heart = document.getElementById('heart');
const message = document.getElementById('message');
const instruction = document.querySelector('.instruction');

const text = `Happy 1st Monthsarry, Pancake ko! 🥞❤️

Thank you for being my sweetest person. I’m so lucky to have you — here’s to many more months filled with love, laughter, and pancakes together 💕 

I Love you po Pancake muaaahhhhh!!!!!`;

heart.addEventListener('click', () => {
  heart.style.opacity = '0';
  instruction.style.opacity = '0';
  heart.style.transform = 'scale(0.5)';
  
  setTimeout(() => {
    heart.style.display = 'none';
    instruction.style.display = 'none';
    message.style.display = 'block';
    typeMessage(text, message, 40);
  }, 600); // wait until heart fades out
});

function typeMessage(text, element, speed) {
  let i = 0;
  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}
