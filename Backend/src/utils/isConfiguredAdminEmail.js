const isConfiguredAdminEmail = (email) => {
  const configuredEmail = process.env.ADMIN_EMAIL;
  if (!configuredEmail || !configuredEmail.trim()) {
    return false;
  }

  return String(email || "").trim().toLowerCase() === configuredEmail.trim().toLowerCase();
};

module.exports = isConfiguredAdminEmail;
