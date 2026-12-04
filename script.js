const others = [1, 2, 3, 4, 6, 7, 8, 9, 10];
const grid = document.getElementById('grid');
const msg = document.getElementById('msg');

function build() {
  grid.innerHTML = '';
  for (let i = 0; i < 10; i++) {
    const b = document.createElement('button');
    b.className = 'box';
    b.textContent = 'pick';
    b.addEventListener('click', () => openBox(i));
    grid.appendChild(b);
  }
}

function openBox(idx) {
  // შემთხვევითი რიგი (Fisher-Yates)
  const sh = [...others];
  for (let j = sh.length - 1; j > 0; j--) {
    const r = Math.floor(Math.random() * (j + 1));
    [sh[j], sh[r]] = [sh[r], sh[j]];
  }

  let k = 0;
  [...grid.children].forEach((b, i) => {
    b.disabled = true;
    if (i === idx) {
      b.textContent = '5';
      b.classList.add('chosen', 'flip');
    } else {
      b.textContent = sh[k++];
      b.classList.add('flip');
    }
  });
  msg.textContent = 'შენ აირჩიე ყუთი №' + (idx + 1) + ' — მასში 5 წერია, დანარჩენში კი სხვა ციფრებია.';
}

build();
