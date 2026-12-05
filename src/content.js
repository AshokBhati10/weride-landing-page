
function publicDownload(value) {
  if (!value) return null;
  if (/^\/downloads\/[\w.-]+\.apk$/i.test(value)) return value;

  try {
    const url = new URL(value);
    const repositoryHost = /(^|\.)github(?:\.com|\.io|usercontent\.com)$/i.test(url.hostname);
    return url.protocol === 'https:' && !repositoryHost ? value : null;
  } catch {
    return null;
  }
}

export const androidApk = publicDownload(import.meta.env.VITE_ANDROID_APK_URL?.trim());
