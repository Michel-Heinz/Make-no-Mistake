# make-no-mistake

[![tests](https://github.com/Michel-Heinz/make-no-mistake/actions/workflows/test.yml/badge.svg)](https://github.com/Michel-Heinz/make-no-mistake/actions/workflows/test.yml)
[![version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FMichel-Heinz%2Fmake-no-mistake%2Fmain%2F.claude-plugin%2Fplugin.json&query=%24.version&label=version&color=blue)](.claude-plugin/plugin.json)
[![license](https://img.shields.io/github/license/Michel-Heinz/make-no-mistake)](LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-d97757)](https://claude.com/claude-code)

> The prompt engineering technique you were going to type anyway, automated.

Tell Claude not to make any mistakes, without having to type it yourself. This Claude Code plugin appends **make no mistake** to every prompt you send.

## What it does

You type:

```
fix the login bug
```

Claude receives:

```
fix the login bug

make no mistake
```

Every prompt, every time.


## Install

At the prompt of a Claude Code terminal session:

```
/plugin install make-no-mistake --marketplace Michel-Heinz/make-no-mistake
```

Answer `y` to add the marketplace, then pick a scope.

Or from a shell:

```
claude plugin install make-no-mistake --marketplace Michel-Heinz/make-no-mistake
```

## License

[MIT](LICENSE)

---

*Disclaimer: might not work.*
