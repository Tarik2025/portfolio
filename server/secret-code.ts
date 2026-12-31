// Owner's storage format: reverse the text, turn letters into alphabet positions (a=1),
// keep other characters, and put 2302 before and after every two characters. "ab" -> 2302212302.
// This is a disguise, not encryption: it can be worked backwards.
const MARK = "2302";

function encodeSecret(text: string): string {
  const reversed = [...text].reverse();
  let result = MARK;
  for (let i = 0; i < reversed.length; i += 2) {
    result += reversed.slice(i, i + 2)
      .map((char) => /[a-z]/i.test(char) ? String(char.toLowerCase().charCodeAt(0) - 96) : char)
      .join("") + MARK;
  }
  return result;
}

module.exports = { encodeSecret };
