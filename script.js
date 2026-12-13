// complete the JS code
const nameInput = document.getElementById("name");
const scoreInput = document.getElementById("score");
const scores = document.getElementById("scores");

// Save score to Local Storage
function saveScore() {

 let arr = JSON.parse(localStorage.getItem("arr")) || [];

  arr.push({
    name: nameInput.value,
    score: scoreInput.value
  });

   localStorage.setItem("arr", JSON.stringify(arr));

  showScores();
}

// Show scores in div
function showScores() {
  // complete the code
	let arr = JSON.parse(localStorage.getItem("arr")) || [];

  // Clear previous content so tables don't stack every time you save
  scores.innerHTML = "";

  if (arr.length === 0) {
    // 2. Use innerHTML (not textContent) so the browser renders the HTML tags
    scores.innerHTML = `<table><tr><td>No scores yet</td></tr></table>`;
  } else {
    const tb = document.createElement("table");
    const tr = document.createElement("tr");
    const th1 = document.createElement("th");
    const th2 = document.createElement("th");

    th1.textContent = "Name";
    th2.textContent = "Score";

    tr.appendChild(th1);
    tr.appendChild(th2);
    tb.appendChild(tr);

    for (let i = 0; i < arr.length; i++) {
      const tr1 = document.createElement("tr");
      const td1 = document.createElement("td");
      const td2 = document.createElement("td");

      td1.textContent = arr[i].name;
      td2.textContent = arr[i].score;

      tr1.appendChild(td1);
      tr1.appendChild(td2);
      tb.appendChild(tr1);
    }

    scores.appendChild(tb);
	}
	
}
