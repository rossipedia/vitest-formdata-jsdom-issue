// @vitest-environment jsdom
import { test, expect } from "vitest";

test("foo", async () => {
  const formData = new FormData();
  formData.set("foo", "bar");

  const req = new Request("http://localhost:3000/", {
    method: "POST",
    body: formData,
  });

  await expect(req.formData()).resolves.toBeInstanceOf(FormData);
});
