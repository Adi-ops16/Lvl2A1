### Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? 

 The any keyword fails the purpose of typescript. Developers use typescript so that they can be sure of what they are receiving and what is expected. the type "any" lets you write anything. you don't have to tell the type, you don't have to follow any specific type. This behavior is not expected. Most people use any when they don't know what type to expect. instead of using "any", the type "unknown" is the better option. __what unknown does?__ It receives the unpredicted data and then lets you define the type. It will stop until u define a type and that is exactly what "any" can't do. 

```ts
    let name : any = "anything"
    name = 90
    name = false
```
In the upper code, the any type failed to stop us from assigning different types to `name`

```ts
    let id : unknown  = "string" 
    const upperCaseId = id.toUpperCase()  //it will give error

    // you have to check the type first
    if(typeof id === "string" ){
        id = id.toUpperCase() //correct
    }
```

So that's how unknown is better than any because it will remind you to define the type after you know what are you dealing with. 

### Explain the concept of type narrowing

```ts
    let id : unknown = "string"
    const upperCaseId = id.toUpperCase() // !error 

    if(typeof id === "string" ){
        id = id.toUpperCase() //narrowed the type to string
    }
```

Here the type of `id` can be anything, but we don't know it yet. when we check what the type is with `typeof guards`. we are narrowing down the type to be string instead of being anything. Same goes with number. That is the core concept of type narrowing.