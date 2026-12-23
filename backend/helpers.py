# Small functions that more than one project uses.
# Everything a form sends is text, so we check it and turn it into numbers here.


def read_number(text, name, low, high):
    try:
        number = float(text)
    except ValueError:
        raise ValueError(f"{name} should be a number, like 12.5")
    if not low <= number <= high:
        raise ValueError(f"{name} should be between {low:,} and {high:,}")
    return number


def read_whole_number(text, name, low, high):
    number = read_number(text, name, low, high)
    if number != int(number):
        raise ValueError(f"{name} should be a whole number, like 3")
    return int(number)


# We count money in cents, because 0.1 + 0.2 is not exactly 0.3 in Python.
def read_cents(text, name):
    dollars = read_number(text.replace("$", ""), name, 0, 1_000_000)
    return round(dollars * 100)


def show_money(cents):
    return f"${cents / 100:,.2f}"


def read_lines(text):
    lines = []
    for line in text.splitlines():
        if line.strip():
            lines.append(line.strip())
    if not lines:
        raise ValueError("write something first")
    return lines
