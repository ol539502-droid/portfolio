import math

from helpers import read_cents, show_money


def plan_savings(goal, saved, monthly):
    goal = read_cents(goal, "goal")
    saved = read_cents(saved, "saved")
    monthly = read_cents(monthly, "monthly")

    missing = goal - saved
    if missing <= 0:
        return "you already have enough"
    if monthly == 0:
        raise ValueError("monthly should be more than 0")

    # ceil rounds up: 3.1 months means you wait 4 months.
    months = math.ceil(missing / monthly)

    result = f"you still need: {show_money(missing)}"
    result += f"\nmonths: {months}"
    result += f"\nyears: {months // 12}, extra months: {months % 12}"
    return result


if __name__ == "__main__":
    print(plan_savings("1200", "200", "75"))
