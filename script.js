// Typing animation (only runs on Home page)
if (document.querySelector('.typing')) {
  const texts = ["Web Developer", "Full Stack Developer", "AI & DS Student", "Tech Enthusiast"];
  let count = 0;
  let index = 0;
  let currentText = '';
  let letter = '';

  (function type(){
    if (count === texts.length) count = 0;
    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    document.querySelector('.typing').textContent = letter;
    if(letter.length === currentText.length){
      count++;
      index = 0;
      setTimeout(type, 1200);
    } else {
      setTimeout(type, 100);
    }
  }());
}
