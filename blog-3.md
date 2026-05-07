### Why are Generics the ultimate tool for reusability, and why are they better than using "any"?

The whole point of TypeScript is knowing exactly what's going in and what's coming out. But sometimes, you build a function where you don't know the type yet like a function that just returns whatever you give it. What Generics do? They act like a placeholder or a "variable for types." Instead of locking a type, Generics capture the type the moment the user passes it in. It’s like saying: "I'll take whatever you give me, and I'll remember exactly what it was."

```ts
    function wrap<T>(item: T): T {
        return item;
    }
    const safeResult = wrap("hello") //safely return string
```
The `<generic_name>` is how we define generics. we then the have to pass it as the type of the input `input:generic_name`. we can use multiple generics `<T,K,L>` like this. So thats how generics give us the flexibility to write clean and safe code.
