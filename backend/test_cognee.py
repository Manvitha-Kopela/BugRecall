from dotenv import load_dotenv
load_dotenv()
import asyncio
import time
import os
from pathlib import Path
import cognee
from cognee import config
from cognee.modules.search.types import SearchType

BASE_DIR = Path(__file__).resolve().parent
SYSTEM_DIR = BASE_DIR / ".cognee_system"
DATA_DIR = BASE_DIR / ".cognee_data"
print("System dir:", SYSTEM_DIR)
print("Data dir:", DATA_DIR)
config.system_root_directory(str(SYSTEM_DIR))
config.data_root_directory(str(DATA_DIR))

print("\nAvailable SearchTypes:", list(SearchType))

async def main():
    t0 = time.time()
    print("\n--- add ---")
    await cognee.add(
        "The login redirect bug happens because JWT is valid but AuthContext state never updates.",
        dataset_name="test_dataset",
    )
    t1 = time.time()
    print(f"add() took {t1 - t0:.2f}s")

    print("\n--- cognify ---")
    await cognee.cognify(datasets=["test_dataset"])
    t2 = time.time()
    print(f"cognify() took {t2 - t1:.2f}s")

    print("\n--- search (before ruled-out update) ---")
    results = await cognee.search(
        query_text="what causes the login redirect bug?",
        query_type=SearchType.GRAPH_COMPLETION,
        datasets=["test_dataset"],
    )
    t3 = time.time()
    print(f"search() took {t3 - t2:.2f}s")
    print("TYPE:", type(results))
    print("RAW RESULTS (before):")
    print(repr(results))

    print("\n--- add ruled-out update ---")
    await cognee.add(
        "UPDATE: JWT expired hypothesis has been tested and is RULED_OUT. JWT was confirmed valid.",
        dataset_name="test_dataset",
    )
    t4 = time.time()
    print(f"add() [update] took {t4 - t3:.2f}s")

    await cognee.cognify(datasets=["test_dataset"])
    t5 = time.time()
    print(f"cognify() [update] took {t5 - t4:.2f}s")

    print("\n--- search after update ---")
    results2 = await cognee.search(
        query_text="what causes the login redirect bug?",
        query_type=SearchType.GRAPH_COMPLETION,
        datasets=["test_dataset"],
    )
    t6 = time.time()
    print(f"search() [after] took {t6 - t5:.2f}s")
    print("TYPE:", type(results2))
    print("RAW RESULTS (after):")
    print(repr(results2))

    print(f"\nTOTAL CHAIN TIME: {t6 - t0:.2f}s")
    print(f"UPDATE-ONLY CHAIN TIME (add+cognify+search after update): {t6 - t3:.2f}s")

if __name__ == "__main__":
    asyncio.run(main())