# demo-shop

A deliberately tiny store API used to demonstrate the [Culprit](https://github.com/Uthmannabeel/culprit)
incident-triage Slack agent.

It exposes a `/checkout` endpoint that charges a customer via the payment client.
The commit history contains a realistic, recent change that breaks checkout — so
Culprit has real evidence to find.

```bash
npm start   # starts on http://localhost:3000
```
