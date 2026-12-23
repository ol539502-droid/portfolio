from difflib import SequenceMatcher


def compare(old, new):
    old_lines = old.splitlines()
    new_lines = new.splitlines()
    if old_lines == new_lines:
        return "both texts are the same"

    result = []
    matcher = SequenceMatcher(None, old_lines, new_lines)

    # Each step says which lines to look at and if they are equal or not.
    for step, old_start, old_end, new_start, new_end in matcher.get_opcodes():
        if step == "equal":
            for line in old_lines[old_start:old_end]:
                result.append("  " + line)
        else:
            for line in old_lines[old_start:old_end]:
                result.append("- " + line)
            for line in new_lines[new_start:new_end]:
                result.append("+ " + line)
    return "\n".join(result)


if __name__ == "__main__":
    print(compare("milk\neggs\nbread", "milk\ncheese\nbread"))
