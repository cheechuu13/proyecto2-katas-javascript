const names = [
  "Peter",
  "Steve",
  "Tony",
  "Natasha",
  "Clint",
  "Logan",
  "Xabier",
  "Bruce",
  "Peggy",
  "Jessica",
  "Marc",
];
function nameFinder(nameList, name) {
  const index = nameList.indexOf(name);
  if (index !== -1) {
    return { found: true, position: index };
  } else {
    return { found: false, position: -1 };
  }
}
console.log(nameFinder(names, "Tony"));
nameFinder(names);
