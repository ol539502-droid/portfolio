import string
from collections import Counter

from helpers import read_lines

WORDS_PER_MINUTE = 200


def count_text(text):
    lines = read_lines(text)

    words = []
    for word in text.lower().split():
        word = word.strip(string.punctuation)
        if word:
            words.append(word)

    minutes = len(words) / WORDS_PER_MINUTE

    result = f"words: {len(words)}"
    result += f"\ncharacters: {len(text)}"
    result += f"\nlines: {len(lines)}"
    result += f"\nminutes to read: {minutes:.1f}"

    result += "\n\nmost used words"
    for word, count in Counter(words).most_common(3):
        result += f"\n{word}: {count}"
    return result


if __name__ == "__main__":
    print(count_text("The cat. The dog! The end."))
