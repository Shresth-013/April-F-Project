function nextPage(pageNumber) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page" + pageNumber).classList.add("active");
}

function analyzePage2() {
  if (!validatePage(1,5)) return;

  showOverlay("Analyzing your responses...");

  setTimeout(() => {
    hideOverlay();

    // SHOW RESULT
    document.getElementById("result2").classList.remove("hidden");

    // WAIT THEN GO NEXT
    setTimeout(() => {
      nextPage(3);
    }, 5000);

  }, 5000);
}


function analyzePage3() {
  if (!validatePage(6,8)) return;

  showOverlay("Evaluating personality and responses...");

  setTimeout(() => {
    hideOverlay();

    // SHOW RESULT
    document.getElementById("result3").classList.remove("hidden");

    setTimeout(() => {
      nextPage(4);
    }, 5000);

  }, 5000);
}

function finalSelection() {
  // Show loader on page 4
  document.getElementById("loader4").classList.remove("hidden");

  setTimeout(() => {
    nextPage(5);

    // Hide loading text
    const loading = document.getElementById("finalLoading");
    if (loading) loading.classList.add("hidden");

    // Show result after delay
    setTimeout(() => {
      const result = document.getElementById("finalResult");
      if (result) result.classList.remove("hidden");

      // Play sound safely 💀
      const sound = document.getElementById("faahSound");
      if (sound) {
        sound.currentTime = 0;
        sound.play().catch(() => {
          console.log("Autoplay blocked 😅");
        });
      }

    }, 1500);

  }, 3000);
}

function validatePage(start, end) {
  for (let i = start; i <= end; i++) {
    const checked = document.querySelector(`input[name="q${i}"]:checked`);
    if (!checked) {
      alert("Please answer all questions");
      return false;
    }
  }
  return true;
}

function showOverlay(message) {
  const overlay = document.getElementById("overlay");
  const text = document.getElementById("overlayText");

  text.innerText = message;
  overlay.classList.remove("hidden");
}

function hideOverlay() {
  document.getElementById("overlay").classList.add("hidden");
}