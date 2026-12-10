# In-memory token-bucket rate limiter

A small, time-injectable token-bucket rate limiter — no Redis, no dependencies.

TypeScript Token Bucket Rate Limiter uses only the typescript standard library; there is no service or dependency to install.

```
token-bucket.ts
```
Run the TypeScript Token Bucket Rate Limiter test next to the implementation for concrete examples.

## FAQ

**Do I need anything besides `INFRAI_API_KEY`?**  
No — `npx tsx` and the key. `token-bucket.test.ts` wraps the call in an ordinary HTTPS request, so there is no SDK to install or keep in sync. For a tokenbucket example that is the entire dependency story.

**Can I drop this into an existing project?**  
That is the intent: `token-bucket.test.ts` plus ordinary functions around the call. Copy it in and keep your own error handling.
