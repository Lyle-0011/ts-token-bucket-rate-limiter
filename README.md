# In-memory token-bucket rate limiter

When you are building agent loops and watching token costs, you need to throttle API calls without spinning up Redis. This gives you a lightweight, time-injectable token bucket that runs entirely in memory.

This implementation relies strictly on the standard library. You get zero extra dependencies and no background services to manage, keeping your notebook-to-prod pipeline clean.

```
token-bucket.ts
```

Check the test suite next to the implementation. It walks through the exact usage patterns and timing injections you will need when writing eval harnesses for your rate limits.