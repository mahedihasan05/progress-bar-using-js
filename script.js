let count = 0;
let intv = setInterval(function () {
  if (count <= 99) {
    count++;
    document.querySelector("#progressBar").style.width = `${count}%`;
    document.querySelector("#percentText").textContent = `${count}%`;
  } else {
    document.querySelector("h2").textContent = "Downloaded.";
    clearInterval(intv);
  }
}, 30);
