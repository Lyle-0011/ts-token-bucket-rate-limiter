# In-memory token-bucket rate limiter

A tiny token-bucket rate limiter you can drive from tests by injecting the clock. No Redis, no external service.

The limiter is built only on the standard library, so there is nothing to install or run alongside it.

```
token-bucket.ts
```
Run the tests next to the implementation to see how the bucket behaves under refill and burst.

## FAQ

**Do I need anything besides `INFRAI_API_KEY`?**  
No — `npx tsx` and the key. `token-bucket.test.ts` wraps the call in a plain HTTPS request, so there is no SDK to track or update. For a token-bucket example that is the whole dependency story.