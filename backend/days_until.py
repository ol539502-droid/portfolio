from datetime import date


def days_between(start, end):
    try:
        start = date.fromisoformat(start)
        end = date.fromisoformat(end)
    except ValueError:
        raise ValueError("pick two real dates")

    days = (end - start).days
    if days == 0:
        return "that is the same day"

    if days > 0:
        result = f"days to go: {days}"
    else:
        days = -days
        result = f"days ago: {days}"

    result += f"\nweeks: {days // 7}, extra days: {days % 7}"
    result += f"\nweekday: {end.strftime('%A')}"
    return result


if __name__ == "__main__":
    print(days_between("2026-12-22", "2027-01-01"))
