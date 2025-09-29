// Robust reverse function
function reverseString(str) {
  if (typeof str !== "string") throw new Error("Input must be a string");
  // Array.from
  return Array.from(str).reverse().join("");
}

const $ = (id) => document.getElementById(id);

const input = $("inputText");
const reverseBtn = $("reverseBtn");
const output = $("output");
const copyBtn = $("copyBtn");

function doReverse() {
  const value = input.value ?? "";
  const reversed = reverseString(value);
  output.textContent = reversed;
  copyBtn.style.display = reversed.length ? "inline-block" : "none";
}

reverseBtn.addEventListener("click", doReverse);

// Enter key reverses
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    doReverse();
  }
});

// Copy to clipboard
copyBtn.addEventListener("click", async () => {
  const text = output.textContent || "";
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "Copied ✅";
    setTimeout(() => (copyBtn.textContent = "Copy 📋"), 1200);
  } catch {
    // Fallback if clipboard API blocked
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    copyBtn.textContent = "Copied ✅";
    setTimeout(() => (copyBtn.textContent = "Copy 📋"), 1200);
  }
});

// Initial demo text
input.value = "Hello, welcome to AI4Devs";
doReverse();
