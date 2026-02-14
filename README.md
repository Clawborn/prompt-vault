# 🔐 Prompt Vault

A local-first prompt manager for AI developers. Save, tag, version, and share your best prompts.

## Features

- SQLite-backed local storage
- Tag and search prompts
- Version history per prompt
- Export/import JSON
- CLI + TUI interface

## Install

```bash
npm install -g prompt-vault
```

## Usage

```bash
pv add "Refactor this function for readability" --tags refactor,code
pv search "refactor"
pv list --tag code
pv export > my-prompts.json
```

## License

MIT
