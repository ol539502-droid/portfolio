import secrets
import string

from helpers import read_whole_number


def make_password(length, symbols):
    length = read_whole_number(length, "length", 8, 64)

    characters = string.ascii_letters + string.digits
    if symbols == "yes":
        characters += "!@#$%&*?"

    password = ""
    for _ in range(length):
        password += secrets.choice(characters)
    return password


if __name__ == "__main__":
    print(make_password("16", "yes"))
