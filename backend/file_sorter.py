from pathlib import Path

from helpers import read_lines

FOLDERS = {
    "Pictures": [".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg"],
    "Documents": [".pdf", ".docx", ".txt", ".md", ".xlsx", ".csv"],
    "Music": [".mp3", ".wav", ".flac"],
    "Videos": [".mp4", ".mov", ".mkv"],
    "Code": [".py", ".js", ".jsx", ".html", ".css"],
    "Zips": [".zip", ".rar", ".7z"],
}


def find_folder(file_name):
    ending = Path(file_name).suffix.lower()
    for folder, endings in FOLDERS.items():
        if ending in endings:
            return folder
    return "Other"


def sort_files(text):
    sorted_files = {}
    for file_name in read_lines(text):
        folder = find_folder(file_name)
        sorted_files.setdefault(folder, []).append(file_name)

    result = []
    for folder, file_names in sorted_files.items():
        result.append(folder + "\n  " + "\n  ".join(file_names))
    return "\n\n".join(result)


if __name__ == "__main__":
    print(sort_files("cat.jpg\nhomework.docx\nsong.mp3\ndog.png"))
