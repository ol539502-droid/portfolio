from helpers import read_lines


def clean_text(text, remove_repeats):
    clean_lines = []

    for line in read_lines(text):
        # split() cuts at every space, join() puts back only one.
        line = " ".join(line.split())

        if remove_repeats == "yes" and line in clean_lines:
            continue
        clean_lines.append(line)

    return "\n".join(clean_lines)


if __name__ == "__main__":
    print(clean_text("too    many   spaces\n\n\ntoo many spaces", "yes"))
