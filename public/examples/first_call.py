import asyncio
import os
from pathlib import Path
from uuid import uuid4

from authrail import AsyncEnforceClient, EnforceBlockedError, Operation


async def main():
    client = await AsyncEnforceClient.connect(
        sidecar_url=os.getenv("AUTHRAIL_SIDECAR_URL", "http://127.0.0.1:7078"),
        adapter_token=os.environ["AUTHRAIL_ADAPTER_TOKEN"],
        executor_private_key=Path(os.environ["AUTHRAIL_EXECUTOR_PRIVATE_KEY_FILE"]).read_bytes(),
    )
    calls = 0
    task = str(uuid4())

    async def quote(checked, execution):
        nonlocal calls
        calls += 1
        return {"quoted": checked["amount"]}

    try:
        for amount in (80, 150):
            operation = Operation(
                version_id=os.environ["AUTHRAIL_OPERATION_VERSION_ID"],
                action_key=f"{task}-{amount}", principal_id="demo-user", session_id=task,
                principal_source="application_session", resource_source="not_applicable",
            )
            try:
                checked = await client.enforce(operation, {"amount": amount}, quote)
            except EnforceBlockedError as error:
                if (amount != 150 or error.phase != "tool_call" or
                    error.decision is None or error.decision.outcome != "deny"):
                    raise
                print(f"amount={amount} decision=deny")
            else:
                assert amount == 80 and checked.result["quoted"] == amount
                print(f"amount={amount} decision={checked.call_decision.outcome} quoted={amount}")
        assert calls == 1
        print("function calls=1")
    finally:
        await client.aclose()


if __name__ == "__main__":
    asyncio.run(main())
