from helpers import read_cents, read_number, read_whole_number, show_money


def split_bill(bill, tip, people):
    bill = read_cents(bill, "bill")
    tip = read_number(tip, "tip", 0, 100)
    people = read_whole_number(people, "people", 1, 100)

    tip_cents = round(bill * tip / 100)
    total = bill + tip_cents

    # 100 dollars for 3 people leaves 1 cent, so somebody pays 1 cent more.
    share, left_over = divmod(total, people)

    result = f"tip: {show_money(tip_cents)}\ntotal: {show_money(total)}"
    if left_over:
        result += f"\n{left_over} x {show_money(share + 1)}"
    result += f"\n{people - left_over} x {show_money(share)}"
    return result


if __name__ == "__main__":
    print(split_bill("100", "18", "3"))
