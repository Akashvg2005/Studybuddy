export async function authFetch(url, options = {}, getToken) {
  const headers = new Headers(options.headers || {});
  if (getToken) {
    const token = await getToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }
  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.detail) message = data.detail;
    } catch {
      // Ignore JSON parse failure
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export function uploadWithStages(file, getToken, onStage) {
  return new Promise(async (resolve, reject) => {
    const token = getToken ? await getToken() : null;
    const xhr = new XMLHttpRequest();
    let stageTimers = [];

    const clearTimers = () => {
      stageTimers.forEach((t) => clearTimeout(t));
      stageTimers = [];
    };

    xhr.open("POST", "/api/upload");
    if (token) {
      xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    }

    onStage?.("uploading", 10);

    xhr.upload.addEventListener("progress", (e) => {
      if (!e.lengthComputable) return;
      const pct = Math.min(35, Math.round((e.loaded / e.total) * 35));
      onStage?.("uploading", pct);
    });

    xhr.upload.addEventListener("load", () => {
      onStage?.("chunking", 48);
      stageTimers.push(setTimeout(() => onStage?.("embedding", 68), 450));
      stageTimers.push(setTimeout(() => onStage?.("clustering", 88), 1100));
    });

    xhr.addEventListener("load", () => {
      clearTimers();
      let payload = {};
      try {
        payload = JSON.parse(xhr.responseText || "{}");
      } catch {
        payload = {};
      }
      if (xhr.status >= 200 && xhr.status < 300) {
        onStage?.("done", 100);
        resolve(payload);
      } else {
        reject(new Error(payload.detail || `Upload failed (${xhr.status})`));
      }
    });

    xhr.addEventListener("error", () => {
      clearTimers();
      reject(new Error("Network error during upload."));
    });

    const formData = new FormData();
    formData.append("file", file);
    xhr.send(formData);
  });
}
