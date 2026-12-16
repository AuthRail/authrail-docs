package main

import (
	"context"
	"crypto/rand"
	"errors"
	"fmt"
	"log"
	"os"

	authrail "github.com/AuthRail/authrail-sdk-go"
)

func main() {
	if err := run(context.Background()); err != nil {
		log.Fatal(err)
	}
}

func run(ctx context.Context) error {
	pem, err := os.ReadFile(os.Getenv("AUTHRAIL_EXECUTOR_PRIVATE_KEY_FILE"))
	if err != nil {
		return err
	}
	key, err := authrail.ParseExecutorPrivateKeyPEM(pem)
	if err != nil {
		return err
	}
	url := os.Getenv("AUTHRAIL_SIDECAR_URL")
	if url == "" {
		url = "http://127.0.0.1:7078"
	}
	client, err := authrail.Connect(ctx, authrail.SidecarConfig{
		SidecarURL: url, AdapterToken: os.Getenv("AUTHRAIL_ADAPTER_TOKEN"), ExecutorPrivateKey: key,
	})
	if err != nil {
		return err
	}

	task := rand.Text()
	calls := 0
	for _, amount := range []int{80, 150} {
		operation := authrail.Operation{
			VersionID: os.Getenv("AUTHRAIL_OPERATION_VERSION_ID"), ActionKey: fmt.Sprintf("%s-%d", task, amount),
			PrincipalID: "demo-user", SessionID: task, PrincipalSource: "application_session", ResourceSource: "not_applicable",
		}
		result, call, _, err := authrail.Enforce(ctx, client, operation, map[string]int{"amount": amount},
			func(_ context.Context, input map[string]int, _ authrail.ExecutionContext) (map[string]int, error) {
				calls++
				return map[string]int{"quoted": input["amount"]}, nil
			})
		if err != nil {
			var blocked *authrail.EnforceBlockedError
			if amount != 150 || !errors.As(err, &blocked) || blocked.Phase != "tool_call" || blocked.Decision == nil || blocked.Decision.Outcome != "deny" {
				return err
			}
			fmt.Printf("amount=%d decision=deny\n", amount)
			continue
		}
		if amount != 80 || result["quoted"] != amount {
			return fmt.Errorf("unexpected release for amount %d", amount)
		}
		fmt.Printf("amount=%d decision=%s quoted=%d\n", amount, call.Outcome, result["quoted"])
	}
	if calls != 1 {
		return fmt.Errorf("expected one function call, got %d", calls)
	}
	fmt.Println("function calls=1")
	return nil
}
