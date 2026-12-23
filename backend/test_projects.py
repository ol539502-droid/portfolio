# Run all tests:  npm test
import unittest

from app import PROJECTS, app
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


class TestProjects(unittest.TestCase):
    def test_password_maker(self):
        self.assertEqual(len(make_password("20", "yes")), 20)
        self.assertTrue(make_password("64", "no").isalnum())
        for bad in ["", "abc", "7", "65", "12.5"]:
            with self.assertRaises(ValueError):
                make_password(bad, "yes")

    def test_bill_splitter_loses_no_cents(self):
        self.assertEqual(
            split_bill("100", "0", "3"),
            "tip: $0.00\ntotal: $100.00\n1 x $33.34\n2 x $33.33",
        )
        self.assertEqual(
            split_bill("80", "20", "4"),
            "tip: $16.00\ntotal: $96.00\n4 x $24.00",
        )
        for bad in ["0", "-2", "2.5", ""]:
            with self.assertRaises(ValueError):
                split_bill("100", "10", bad)
        for bad in ["nan", "inf", "-5", "abc"]:
            with self.assertRaises(ValueError):
                split_bill(bad, "10", "2")

    def test_days_until(self):
        self.assertEqual(
            days_between("2026-12-22", "2027-01-01"),
            "days to go: 10\nweeks: 1, extra days: 3\nweekday: Friday",
        )
        self.assertEqual(
            days_between("2026-12-22", "2026-12-20"),
            "days ago: 2\nweeks: 0, extra days: 2\nweekday: Sunday",
        )
        self.assertEqual(days_between("2026-12-22", "2026-12-22"), "that is the same day")
        with self.assertRaises(ValueError):
            days_between("2026-12-22", "2026-02-30")

    def test_savings_planner(self):
        self.assertEqual(
            plan_savings("1200", "200", "100"),
            "you still need: $1,000.00\nmonths: 10\nyears: 0, extra months: 10",
        )
        self.assertIn("\nmonths: 4\n", plan_savings("100", "0", "33"))
        self.assertIn("\nmonths: 3\n", plan_savings("0.30", "0", "0.10"))
        self.assertEqual(plan_savings("100", "100", "5"), "you already have enough")
        with self.assertRaises(ValueError):
            plan_savings("100", "0", "0")

    def test_text_stats(self):
        result = count_text("The cat. The dog!\nthe end")
        self.assertIn("words: 6", result)
        self.assertIn("lines: 2", result)
        self.assertIn("the: 3", result)

    def test_text_cleaner(self):
        messy = "  hello    world \n\n\nhello world\nbye  "
        self.assertEqual(clean_text(messy, "yes"), "hello world\nbye")
        self.assertEqual(clean_text(messy, "no"), "hello world\nhello world\nbye")

    def test_expense_totals(self):
        self.assertEqual(
            add_up("coffee 4.50\nbus ticket $2.75\n\nCoffee 3"),
            "coffee: $7.50\nbus ticket: $2.75\n\ntotal: $10.25",
        )
        for bad in ["coffee", "coffee four", "coffee 4,50", "coffee nan"]:
            with self.assertRaisesRegex(ValueError, "coffee"):
                add_up(bad)

    def test_shopping_list(self):
        self.assertEqual(
            merge_list("2 eggs\nmilk\n3 Eggs\nmilk\n7up"),
            "5 eggs\n2 milk\n1 7up",
        )

    def test_file_sorter(self):
        self.assertEqual(
            sort_files("cat.JPG\nnotes.txt\ndog.png\nREADME"),
            "Pictures\n  cat.JPG\n  dog.png\n\nDocuments\n  notes.txt\n\nOther\n  README",
        )

    def test_compare_texts(self):
        self.assertEqual(compare("a\nb\nc", "a\nx\nc"), "  a\n- b\n+ x\n  c")
        self.assertEqual(compare("same", "same"), "both texts are the same")

    def test_empty_text_gives_a_friendly_error(self):
        for function in [count_text, add_up, merge_list, sort_files]:
            with self.assertRaisesRegex(ValueError, "write something"):
                function("  \n ")


class TestApi(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_runs_a_project(self):
        form = {"bill": "10", "tip": "0", "people": "2"}
        answer = self.client.post("/api/bill-splitter", json=form)
        self.assertEqual(answer.status_code, 200)
        self.assertIn("2 x $5.00", answer.json["result"])

    def test_there_are_ten(self):
        self.assertEqual(len(PROJECTS), 10)

    def test_bad_requests_get_an_error_not_a_crash(self):
        bad_forms = [{}, [], None, {"text": 5}, {"text": "a", "extra": "b"}]
        for form in bad_forms:
            answer = self.client.post("/api/text-stats", json=form)
            self.assertEqual(answer.status_code, 400, form)
            self.assertTrue(answer.json["error"])
        self.assertEqual(self.client.post("/api/nope", json={}).status_code, 404)

    def test_too_much_text(self):
        answer = self.client.post("/api/text-stats", json={"text": "a" * 50_000})
        self.assertEqual(answer.status_code, 413)
        self.assertTrue(answer.json["error"])


if __name__ == "__main__":
    unittest.main()
