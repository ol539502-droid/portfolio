# The backend. The React page sends a form here, and Python sends the answer back.
from inspect import signature

from flask import Flask, request

from bill_splitter import split_bill
from compare_texts import compare
from days_until import days_between
from expense_totals import add_up
from file_sorter import sort_files
from password_maker import make_password
from savings_planner import plan_savings
from shopping_list import merge_list
from text_cleaner import clean_text
from text_stats import count_text

PROJECTS = {
    "password-maker": make_password,
    "bill-splitter": split_bill,
    "days-until": days_between,
    "savings-planner": plan_savings,
    "text-stats": count_text,
    "text-cleaner": clean_text,
    "expense-totals": add_up,
    "shopping-list": merge_list,
    "file-sorter": sort_files,
    "compare-texts": compare,
}

# "npm run build" puts the finished React site in dist, and Flask shows it.
app = Flask(__name__, static_folder="../dist", static_url_path="")
app.config["MAX_CONTENT_LENGTH"] = 20_000


@app.get("/")
def home():
    return app.send_static_file("index.html")


@app.post("/api/<slug>")
def run_project(slug):
    function = PROJECTS.get(slug)
    if function is None:
        return {"error": "there is no project with this name"}, 404

    # Anyone can send anything here, so check the form before using it.
    form = request.get_json(silent=True)
    if not is_good_form(form, function):
        return {"error": "the form is not filled in correctly"}, 400

    try:
        return {"result": function(**form)}
    except ValueError as error:
        return {"error": str(error)}, 400


def is_good_form(form, function):
    if not isinstance(form, dict):
        return False
    if set(form) != set(signature(function).parameters):
        return False
    return all(isinstance(value, str) for value in form.values())


@app.errorhandler(413)
def too_long(_error):
    return {"error": "that is too much text"}, 413


if __name__ == "__main__":
    app.run(port=5000)
