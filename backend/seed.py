"""
Seed script — populates the DB with demo students and sample bugs.

Run:  .venv\\Scripts\\python seed.py
(from the backend/ directory)
"""
from dotenv import load_dotenv
load_dotenv()

import sys
import os
from datetime import datetime, timezone, timedelta

# Ensure the backend root is on sys.path so app imports resolve
sys.path.insert(0, os.path.dirname(__file__))

from app.database import SessionLocal, Base, engine
from app import models
from app.auth import hash_password

# Create all tables
Base.metadata.create_all(bind=engine)

db = SessionLocal()


def _clear_tables():
    """Wipe existing seed data to allow re-running the script cleanly."""
    db.query(models.BugRelation).delete()
    db.query(models.DebuggingSession).delete()
    db.query(models.Bug).delete()
    db.query(models.Student).delete()
    db.commit()


def _now(offset_hours: int = 0):
    return datetime.now(timezone.utc) - timedelta(hours=offset_hours)


def main():
    _clear_tables()

    # ------------------------------------------------------------------
    # Students
    # ------------------------------------------------------------------
    alice = models.Student(
        name="Alice Johnson",
        email="alice@demo.com",
        password_hash=hash_password("demo123"),
    )
    bob = models.Student(
        name="Bob Smith",
        email="bob@demo.com",
        password_hash=hash_password("demo123"),
    )
    db.add_all([alice, bob])
    db.commit()
    db.refresh(alice)
    db.refresh(bob)
    print(f"Created students: {alice.name} (id={alice.id}), {bob.name} (id={bob.id})")

    # ------------------------------------------------------------------
    # Alice's bugs (7 bugs — variety of languages and error types)
    # ------------------------------------------------------------------
    alice_bugs_data = [
        dict(
            language="Python",
            code="fruits = ['apple', 'banana']\nprint(fruits[5])",
            error_message="IndexError: list index out of range",
            error_type="IndexError",
            root_cause="Accessing index 5 on a list that only has 2 elements (indices 0 and 1).",
            explanation="An IndexError occurred because the code tried to access an element at index 5 but the list only has 2 items.",
            solution="Check the list length before accessing an index. Use len(fruits) to guard access or use a try/except block.",
            corrected_code="fruits = ['apple', 'banana']\nif len(fruits) > 5:\n    print(fruits[5])\nelse:\n    print('Index out of range')",
            learning_tip="Always validate list indices against len() before direct access, especially when the index comes from user input or computation.",
            status="solved",
        ),
        dict(
            language="Python",
            code="def greet(name):\n    message = 'Hello, ' + nme\n    return message\nprint(greet('Alice'))",
            error_message="NameError: name 'nme' is not defined",
            error_type="NameError",
            root_cause="Typo: 'nme' was used instead of 'name' inside the function body.",
            explanation="Python raised a NameError because 'nme' doesn't exist in the local or global scope.",
            solution="Fix the typo — change 'nme' to 'name'.",
            corrected_code="def greet(name):\n    message = 'Hello, ' + name\n    return message\nprint(greet('Alice'))",
            learning_tip="Use an IDE with autocomplete to catch typos in variable names early.",
            status="solved",
        ),
        dict(
            language="Python",
            code="result = '10' + 5",
            error_message="TypeError: can only concatenate str (not 'int') to str",
            error_type="TypeError",
            root_cause="Python does not implicitly convert between str and int during the + operator.",
            explanation="The + operator cannot mix a string ('10') and an integer (5); Python requires both operands to be the same type.",
            solution="Convert the integer to a string: '10' + str(5), or convert the string to an int: int('10') + 5.",
            corrected_code="result = int('10') + 5\nprint(result)  # 15",
            learning_tip="Python is strongly typed — always be explicit about type conversions.",
            status="solved",
        ),
        dict(
            language="JavaScript",
            code="const user = null;\nconsole.log(user.name);",
            error_message="TypeError: Cannot read properties of null (reading 'name')",
            error_type="TypeError",
            root_cause="Attempting to access a property on a null value.",
            explanation="'user' is null, so trying to read 'user.name' throws a TypeError in JavaScript.",
            solution="Guard with optional chaining or a null check: user?.name or if (user) { ... }",
            corrected_code="const user = null;\nconsole.log(user?.name ?? 'Unknown');",
            learning_tip="Use optional chaining (?.) and nullish coalescing (??) to safely access nested properties.",
            status="solved",
        ),
        dict(
            language="JavaScript",
            code="function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, '3'));",
            error_message="Expected number but got NaN-like concatenation result: '23'",
            error_type="TypeError",
            root_cause="JavaScript's + operator performs string concatenation when one operand is a string.",
            explanation="'2' + '3' results in '23' instead of 5 because '3' is a string. JavaScript coerces 2 to '2' and concatenates.",
            solution="Parse both arguments as numbers: Number(a) + Number(b), or validate input types.",
            corrected_code="function add(a, b) {\n  return Number(a) + Number(b);\n}\nconsole.log(add(2, '3')); // 5",
            learning_tip="JavaScript's dynamic typing and type coercion can cause subtle bugs — use TypeScript or explicit type checks in numeric operations.",
            status="unsolved",
        ),
        dict(
            language="Python",
            code="data = {'name': 'Alice'}\nprint(data['age'])",
            error_message="KeyError: 'age'",
            error_type="KeyError",
            root_cause="The dictionary does not have a key 'age', so direct bracket access raises KeyError.",
            explanation="Accessing a key that doesn't exist in a Python dict using [] raises KeyError.",
            solution="Use dict.get('age', default) or check 'age' in data before access.",
            corrected_code="data = {'name': 'Alice'}\nprint(data.get('age', 'Not found'))",
            learning_tip="Prefer .get() with a default value over bracket access for dict keys that may not always be present.",
            status="solved",
        ),
        dict(
            language="Java",
            code="public class Main {\n    public static void main(String[] args) {\n        String s = null;\n        System.out.println(s.length());\n    }\n}",
            error_message="NullPointerException at Main.main(Main.java:4)",
            error_type="NullPointerException",
            root_cause="Calling .length() on a null String reference derefs a null pointer.",
            explanation="In Java, calling any method on a null reference immediately throws NullPointerException.",
            solution="Null-check before use: if (s != null) { ... } or use Objects.requireNonNullElse(s, \"\").",
            corrected_code='public class Main {\n    public static void main(String[] args) {\n        String s = null;\n        if (s != null) {\n            System.out.println(s.length());\n        } else {\n            System.out.println("String is null");\n        }\n    }\n}',
            learning_tip="Initialize variables to safe defaults (e.g., empty string \"\") rather than null when possible. Use Optional<T> in modern Java.",
            status="unsolved",
        ),
    ]

    alice_bugs = []
    for i, data in enumerate(alice_bugs_data):
        bug = models.Bug(student_id=alice.id, **data)
        db.add(bug)
        db.flush()

        session = models.DebuggingSession(
            student_id=alice.id,
            bug_id=bug.id,
            was_recalled=i >= 2,  # first 2 have no prior history
            completed_at=_now(offset_hours=(len(alice_bugs_data) - i) * 3),
        )
        db.add(session)
        alice_bugs.append(bug)

    db.commit()
    for b in alice_bugs:
        db.refresh(b)
    print(f"Created {len(alice_bugs)} bugs for Alice")

    # BugRelations for Alice — similar Python TypeError bugs
    rel1 = models.BugRelation(
        bug_id=alice_bugs[2].id,       # Python TypeError
        related_bug_id=alice_bugs[4].id,  # JS TypeError
        similarity_score=42.0,
    )
    # Python IndexError relates to JavaScript null access (both access-related)
    rel2 = models.BugRelation(
        bug_id=alice_bugs[0].id,       # IndexError
        related_bug_id=alice_bugs[3].id,  # JS null TypeError
        similarity_score=40.0,
    )
    # Python NameError relates to Python KeyError (both lookup errors)
    rel3 = models.BugRelation(
        bug_id=alice_bugs[1].id,       # NameError
        related_bug_id=alice_bugs[5].id,  # KeyError
        similarity_score=40.0,
    )
    db.add_all([rel1, rel2, rel3])
    db.commit()
    print("Created BugRelations for Alice")

    # ------------------------------------------------------------------
    # Bob's bugs (3 bugs)
    # ------------------------------------------------------------------
    bob_bugs_data = [
        dict(
            language="Python",
            code="x = int(input('Enter a number: '))\nprint(10 / x)",
            error_message="ZeroDivisionError: division by zero",
            error_type="ZeroDivisionError",
            root_cause="The user entered 0, causing division by zero.",
            explanation="Dividing any number by zero in Python raises ZeroDivisionError.",
            solution="Validate that x != 0 before dividing, or catch ZeroDivisionError.",
            corrected_code="x = int(input('Enter a number: '))\nif x == 0:\n    print('Cannot divide by zero')\nelse:\n    print(10 / x)",
            learning_tip="Always validate divisors before division, especially when the value comes from user input.",
            status="solved",
        ),
        dict(
            language="Python",
            code="import numppy\nnumppy.array([1, 2, 3])",
            error_message="ModuleNotFoundError: No module named 'numppy'",
            error_type="ModuleNotFoundError",
            root_cause="Typo in the module name: 'numppy' instead of 'numpy'.",
            explanation="Python cannot find a module named 'numppy' because it doesn't exist; the correct name is 'numpy'.",
            solution="Fix the typo: import numpy",
            corrected_code="import numpy\nnumpy.array([1, 2, 3])",
            learning_tip="Double-check module spellings against pip list or the library's PyPI page.",
            status="solved",
        ),
        dict(
            language="C",
            code='#include <stdio.h>\nint main() {\n    int arr[3] = {1, 2, 3};\n    printf("%d\\n", arr[10]);\n    return 0;\n}',
            error_message="Segmentation fault (core dumped)",
            error_type="segmentation fault",
            root_cause="Accessing arr[10] writes/reads beyond the allocated array bounds, invoking undefined behaviour and a segfault.",
            explanation="C does not perform bounds checking. Reading arr[10] on a 3-element array accesses memory that doesn't belong to the program.",
            solution="Only access valid indices 0–2. Add bounds-checking logic before array access.",
            corrected_code='#include <stdio.h>\nint main() {\n    int arr[3] = {1, 2, 3};\n    int idx = 10;\n    if (idx >= 0 && idx < 3) {\n        printf("%d\\n", arr[idx]);\n    } else {\n        printf("Index out of bounds\\n");\n    }\n    return 0;\n}',
            learning_tip="In C, always track array sizes explicitly and validate indices. Use Valgrind or AddressSanitizer to detect memory errors.",
            status="unsolved",
        ),
    ]

    bob_bugs = []
    for i, data in enumerate(bob_bugs_data):
        bug = models.Bug(student_id=bob.id, **data)
        db.add(bug)
        db.flush()

        session = models.DebuggingSession(
            student_id=bob.id,
            bug_id=bug.id,
            was_recalled=False,
            completed_at=_now(offset_hours=(len(bob_bugs_data) - i) * 5),
        )
        db.add(session)
        bob_bugs.append(bug)

    db.commit()
    for b in bob_bugs:
        db.refresh(b)
    print(f"Created {len(bob_bugs)} bugs for Bob")

    db.close()
    print("\nSeed complete!")
    print("  alice@demo.com / demo123")
    print("  bob@demo.com   / demo123")


if __name__ == "__main__":
    main()
