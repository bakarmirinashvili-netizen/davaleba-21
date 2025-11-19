/*
// davaleba 1

const massive = [
  "react",
  "javascript",
  "python",
  "java",
  "ruby",
  "css",
  "html",
  "golang",
];

massive
  .filter((word) => word.length > 6)
  .map((word) => word + " is cool")
  .forEach((word) => console.log(word));

//davaleba 2

const massive = [
  "apple",
  "hello",
  "world",
  "javascript",
  "code",
  "education",
  "programming",
  "dog",
];

const vowels = "aeiouAEIOU";

const result = massive
  .filter((word) => {
    let count = 0;
    for (let i = 0; i < word.length; i++) {
      if (vowels.includes(word[i])) count++;
    }
    return count > 3;
  })

  .map((word) => {
    let count = 0;
    for (let i = 0; i < word.length; i++) {
      if (vowels.includes(word[i])) {
        count++;
      }
    }
    return word  +" " + count + " vowels";
  });

console.log(result);
  */
//davaleba 3

const words = [
  "racecar",
  "hello",
  "level",
  "world",
  "madam",
  "javascript",
  "civic",
  "test",
];

const result = words.filter((word) => {
  for (let i = 0; i < word.length / 2; i++) {
    if (word[i] !== word[word.length - 1 - i]) {
      return false;
    }
  }
  return true;
});

result.forEach((word) => console.log(word));
