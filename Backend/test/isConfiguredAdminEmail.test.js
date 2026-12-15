const test = require("node:test");
const assert = require("node:assert/strict");
const isConfiguredAdminEmail = require("../src/utils/isConfiguredAdminEmail");

test("only matches the server-configured admin email", () => {
  const originalAdminEmail = process.env.ADMIN_EMAIL;

  try {
    delete process.env.ADMIN_EMAIL;
    assert.equal(isConfiguredAdminEmail("admin@example.com"), false);

    process.env.ADMIN_EMAIL = " Admin@Example.com ";
    assert.equal(isConfiguredAdminEmail("admin@example.com"), true);
    assert.equal(isConfiguredAdminEmail("other@example.com"), false);
  } finally {
    if (originalAdminEmail === undefined) {
      delete process.env.ADMIN_EMAIL;
    } else {
      process.env.ADMIN_EMAIL = originalAdminEmail;
    }
  }
});
