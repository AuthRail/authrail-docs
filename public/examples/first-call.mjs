import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { EnforceBlockedError, EnforceClient } from '@authrail/sdk-node';

const client = await EnforceClient.connect({
  sidecarUrl: process.env.AUTHRAIL_SIDECAR_URL ?? 'http://127.0.0.1:7078',
  adapterToken: process.env.AUTHRAIL_ADAPTER_TOKEN,
  executorPrivateKey: await readFile(process.env.AUTHRAIL_EXECUTOR_PRIVATE_KEY_FILE, 'utf8'),
});

let calls = 0;
const task = randomUUID();
for (const amount of [80, 150]) {
  const operation = {
    operationVersionId: process.env.AUTHRAIL_OPERATION_VERSION_ID,
    actionKey: task + '-' + amount,
    principalId: 'demo-user', sessionId: task,
    principalSource: 'application_session', resourceSource: 'not_applicable',
  };
  try {
    const checked = await client.enforce(operation, { amount }, input => {
      calls++;
      return { quoted: input.amount };
    });
    assert.equal(amount, 80);
    assert.equal(checked.result.quoted, amount);
    console.log(`amount=${amount} decision=${checked.callDecision.outcome} quoted=${checked.result.quoted}`);
  } catch (error) {
    if (!(error instanceof EnforceBlockedError) || error.phase !== 'tool_call' ||
        error.decision?.outcome !== 'deny' || amount !== 150) throw error;
    console.log(`amount=${amount} decision=deny`);
  }
}
assert.equal(calls, 1);
console.log('function calls=1');
