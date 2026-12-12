# Angular Signals in 3 Minutes: example code

The code from the video **"Angular Signals Explained in 3 Minutes"**. Every example compiles on **Angular 22** with strict template checking.

| Component | Shows |
|---|---|
| `Counter` | `signal()`, `set()`, `update()`, and reading a signal in a template |
| `Cart` | `computed()` for a cart total, and `update()` with a new array instead of `push()` |
| `Theme` | `effect()` that saves to `localStorage` |
| `Greeting` | Signal inputs with `input.required()` plus `computed()`, and `output()` |
| `Shipping` | `linkedSignal()`: derived state the user can still change |
| `UserCard` | `httpResource()` with `isLoading()`, `hasValue()` and `value()` |

All the examples are in [`src/signals-demo.ts`](src/signals-demo.ts).

## Cheat sheet

| Use | For |
|---|---|
| `signal()` | state |
| `computed()` | derived values (cached, read-only) |
| `effect()` | side effects: storage, logging, non-Angular libraries |
| `linkedSignal()` | derived values the user can override |
| `resource()` / `httpResource()` | async data |

## 3 common mistakes

1. `{{ count }}` → `{{ count() }}`: signals are read by calling them.
2. `this.items().push(item)` → `this.items.update(l => [...l, item])`: create a new array.
3. `effect(() => this.b.set(this.a()))` → `b = computed(() => this.a())`: derive the value, don't copy it.

## Check it yourself

```bash
npm install
npx ngc -p tsconfig.json
```
