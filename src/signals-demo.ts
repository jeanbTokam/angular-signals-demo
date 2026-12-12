import { Component, signal, computed, effect, input, linkedSignal, output } from '@angular/core';
import { httpResource } from '@angular/common/http';

// ---------- 1. signal() + template ----------
@Component({
  selector: 'app-counter',
  template: `
    <p>Count: {{ count() }}</p>
    <p>Double: {{ double() }}</p>
    <button (click)="increment()">+1</button>
  `,
})
export class Counter {
  count = signal(0);
  double = computed(() => this.count() * 2);

  increment() {
    this.count.update(c => c + 1);
  }

  reset() {
    this.count.set(0);
  }
}

// ---------- 2. computed() with a cart ----------
interface Item { name: string; price: number; qty: number; }

@Component({
  selector: 'app-cart',
  template: `<p>{{ items().length }} items · Total: {{ total() }}</p>`,
})
export class Cart {
  items = signal<Item[]>([{ name: 'Book', price: 12, qty: 2 }]);
  total = computed(() =>
    this.items().reduce((sum, i) => sum + i.price * i.qty, 0)
  );

  add(item: Item) {
    this.items.update(list => [...list, item]);   // new array, not push()
  }
}

// ---------- 3. effect() ----------
@Component({ selector: 'app-theme', template: `{{ theme() }}` })
export class Theme {
  theme = signal<'light' | 'dark'>('light');

  constructor() {
    effect(() => {
      localStorage.setItem('theme', this.theme());
    });
  }
}

// ---------- 4. signal inputs / outputs ----------
@Component({
  selector: 'app-greeting',
  template: `<h2>Hello, {{ name() }}!</h2> <small>{{ upper() }}</small>`,
})
export class Greeting {
  name = input.required<string>();
  upper = computed(() => this.name().toUpperCase());
  greeted = output<string>();
}

// ---------- 5. linkedSignal() ----------
@Component({ selector: 'app-shipping', template: `{{ selected() }}` })
export class Shipping {
  options = signal(['Standard', 'Express']);
  selected = linkedSignal(() => this.options()[0]);

  choose(option: string) {
    this.selected.set(option);
  }
}

// ---------- 6. httpResource() ----------
interface User { name: string; }

@Component({
  selector: 'app-user',
  template: `
    @if (user.isLoading()) {
      <p>Loading...</p>
    } @else if (user.hasValue()) {
      <p>{{ user.value().name }}</p>
    }
  `,
})
export class UserCard {
  userId = signal(1);
  user = httpResource<User>(() => `/api/users/${this.userId()}`);
}
