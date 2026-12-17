const range = document.getElementById("index-range");
const score = document.getElementById("score");
const verdict = document.getElementById("verdict");
const meaning = document.getElementById("meaning");

function updateDecision() {
  const value = Number(range.value);
  let result;

  if (value < 45) {
    result = ["Not feasible", "The evidence suggests significant barriers to proceeding."];
  } else if (value < 65) {
    result = ["Reconsider", "The opportunity is uncertain and may require a substantially revised approach."];
  } else if (value < 82) {
    result = ["Proceed with care", "An opportunity conditional on addressing specific issues."];
  } else {
    result = ["Strong opportunity", "The evidence supports advancing, subject to standard diligence."];
  }

  score.textContent = value;
  verdict.textContent = result[0];
  meaning.textContent = result[1];
}

range.addEventListener("input", updateDecision);
