from helpers import read_lines


def merge_list(text):
    amounts = {}

    for line in read_lines(text):
        # "2 eggs" has an amount. "milk" does not, so it counts as 1.
        parts = line.lower().split(maxsplit=1)
        if len(parts) == 2 and parts[0].isdecimal():
            amount = int(parts[0])
            item = parts[1]
        else:
            amount = 1
            item = line.lower()

        amounts[item] = amounts.get(item, 0) + amount

    result = []
    for item, amount in amounts.items():
        result.append(f"{amount} {item}")
    return "\n".join(result)


if __name__ == "__main__":
    print(merge_list("2 eggs\nmilk\n3 eggs"))
