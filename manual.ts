import { JSDOM, VirtualConsole } from "jsdom";

const formData = new FormData();
formData.set("foo", "bar");

const req = new Request("http://localhost:3000/", {
  method: "POST",
  body: formData,
});

console.log(await req.formData());

const virtualConsole = new VirtualConsole({ captureRejections: true });
virtualConsole.forwardTo(console);

const dom = new JSDOM(undefined, {
  url: "http://localhost:3000/",
  runScripts: 'dangerously',
  virtualConsole,
});

dom.window['Request'] = globalThis['Request'];

dom.window.eval(`
  async function run() {
    const formData = new FormData();
    formData.set("foo", "bar");

    const req = new Request("http://localhost:3000/", {
      method: "POST",
      body: formData,
    });

    console.log(await req.formData());
  }
  run();
`);
