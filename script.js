// Cambia el color del título al hacer clic
document.querySelector('h1')
  .addEventListener('click', () => {
    const colors = ['#2c3e50', '#e74c3c', '#27ae60', '#f39c12'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.querySelector('h1').style.color = randomColor;
  });