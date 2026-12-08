# Cloudflare

Same recipe as [vn-lunar-calendar](https://github.com/dainv123/vn-lunar-calendar):

```toml
name = "bat-tu"
compatibility_date = "2025-12-01"

[assets]
directory = "."
```

- Deploy command: `npx wrangler deploy`
- Do **not** set Pages-only `pages_build_output_dir` when the deploy step is `wrangler deploy`
- Local gate: `npx wrangler deploy --dry-run`
