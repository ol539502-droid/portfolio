from collections import Counter

from helpers import read_cents, read_lines, show_money


def add_up(text):
    totals = Counter()

    for line in read_lines(text):
        # "bus ticket 2.75" becomes "bus ticket" and "2.75"
        parts = line.rsplit(maxsplit=1)
        if len(parts) != 2:
            raise ValueError(f'"{line}" needs a name and a price, like: coffee 4.50')
        name, price = parts
        totals[name.lower()] += read_cents(price, f'the price in "{line}"')

    result = ""
    for name, cents in totals.most_common():
        result += f"{name}: {show_money(cents)}\n"
    return result + f"\ntotal: {show_money(totals.total())}"


if __name__ == "__main__":
    print(add_up("coffee 4.50\nbus ticket 2.75\ncoffee 3"))
