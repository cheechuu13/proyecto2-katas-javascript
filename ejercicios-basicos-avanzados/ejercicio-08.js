const avengers = [
  "Hulk",
  "Thor",
  "Iron Man",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];
function findLongestWord(avengers) {
  let longestWord = "";
  for (const avenger of avengers) {
    if (avenger.length > longestWord.length) {
      longestWord = avenger;
    }
  }
  console.log(longestWord);
}
findLongestWord(avengers);
