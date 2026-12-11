const cells = document.querySelectorAll('.cell');

cells.forEach(cell => {
  cell.addEventListener('click', (e) => {
    const index = e.target.getAttribute('data-index');
    console.log(`Clicked cell ${index}`);
    e.target.textContent = 'X';
  });
});