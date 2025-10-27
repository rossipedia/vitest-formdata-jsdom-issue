# Issue with `Request` and `FormData` in `jsdom` environment

It seems as though the default `jest` environment in `vitest` provides `FormData` and `Request` that are not compatible with each other, or at least do not behave as expected.

Running the following snippet in the browser works as expected and sets the `Request` instance's `Content-Type` header correctly:

```ts
const formData = new FormData();
formData.set("foo", "bar");

const req = new Request("http://localhost:3000/", {
  method: "POST",
  body: formData,
});

console.log(await req.formData());
```

However, when using the `jsdom` environment in `vitest`, this throws an error:

```sh
TypeError: Content-Type was not one of "multipart/form-data" or "application/x-www-form-urlencoded".
```

To see it in action, you can run the `test` script in this repo:

```sh
$ npm install
$ npm test
```

I _believe_ this is due to `jsdom` supplying its own `FormData` class, but _not_ its own `Request` class. You can see that by running `node manual.ts`, which supplies the `globalThis.Request` to a JSDOM instance, but does not supply `globalThis.FormData`

However, if you update it to supply `globalThis.FormData` as well, things start working:

```diff
  const dom = new JSDOM(undefined, {
    url: "http://localhost:3000/",
    runScripts: 'dangerously',
    virtualConsole,
  });

  dom.window['Request'] = globalThis['Request'];
+ dom.window['FormData'] = globalThis['FormData'];

  dom.window.eval(`
```