const samplePreset = {
  project: "Homepage rewrite and conversion sprint",
  originalScope: "One homepage plus one revision round",
  newRequest: "Add a pricing page rewrite and a second walkthrough round for stakeholders.",
  impactReason: "It adds another high-importance funnel page and extra review coordination",
  feeDelta: "$1.2k additional",
  timeDelta: "+5 business days",
  paymentTrigger: "Approved and paid before the added work begins",
  revisedOutcome: "Homepage and pricing page copy delivered with two walkthrough rounds",
  tone: "clear"
};

const toneMap = {
  clear: {
    angle: "Keep the change order easy to approve and hard to misunderstand.",
    opener: "This request changes the original scope in a commercially meaningful way"
  },
  firm: {
    angle: "Be direct that extra work requires extra time and money.",
    opener: "This falls outside the agreed scope and needs formal approval"
  },
  client: {
    angle: "Frame the change as reasonable, transparent, and supportive.",
    opener: "This update keeps the project aligned while making the added work explicit"
  },
  formal: {
    angle: "Use language that reads like a clean contractual addendum.",
    opener: "This change order documents the requested adjustment to the original engagement"
  }
};

const form = document.getElementById("changeForm");
const sampleButton = document.getElementById("sampleButton");
const resetButton = document.getElementById("resetButton");
const copyButton = document.getElementById("copyButton");
const walletButton = document.getElementById("walletButton");
const walletAddress = document.getElementById("walletAddress");

const angle = document.getElementById("angle");
const summary = document.getElementById("summary");
const changeOrder = document.getElementById("changeOrder");
const feeNote = document.getElementById("feeNote");
const timelineNote = document.getElementById("timelineNote");
const approvalMessage = document.getElementById("approvalMessage");
const paymentNote = document.getElementById("paymentNote");

function clean(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function setMuted(element, text) {
  element.textContent = text;
  element.classList.add("muted");
}

function setActive(element, text) {
  element.textContent = text;
  element.classList.remove("muted");
}

function getValues() {
  const data = new FormData(form);

  return {
    project: clean(data.get("project")),
    originalScope: clean(data.get("originalScope")),
    newRequest: clean(data.get("newRequest")),
    impactReason: clean(data.get("impactReason")),
    feeDelta: clean(data.get("feeDelta")),
    timeDelta: clean(data.get("timeDelta")),
    paymentTrigger: clean(data.get("paymentTrigger")),
    revisedOutcome: clean(data.get("revisedOutcome")),
    tone: clean(data.get("tone"))
  };
}

function buildSummary(data) {
  return `${data.project}: requested scope expanded beyond ${data.originalScope.toLowerCase()}, so the added work should be approved as a paid change order.`;
}

function buildChangeOrder(data, tone) {
  const lines = [
    `${tone.opener}.`,
    ``,
    `Original scope`,
    `${data.originalScope}.`,
    ``,
    `Requested addition`,
    `${data.newRequest}.`,
    ``,
    `Why this changes the engagement`,
    `${data.impactReason}.`,
    ``,
    `Revised outcome if approved`,
    `${data.revisedOutcome}.`
  ];

  return lines.join("\n");
}

function buildFeeNote(data) {
  return `Fee adjustment: ${data.feeDelta}. The added cost reflects the extra work introduced by the new request rather than a change to the original deliverable set.`;
}

function buildTimelineNote(data) {
  return `Timeline impact: ${data.timeDelta}. The revised timing should apply only if the change order is approved.`;
}

function buildApprovalMessage(data) {
  const lines = [
    `Hi,`,
    ``,
    `Following the added request, I put together a simple change order so the project stays clear on scope, timing, and cost.`,
    ``,
    `Added request: ${data.newRequest}`,
    `Additional fee: ${data.feeDelta}`,
    `Timeline impact: ${data.timeDelta}`,
    ``,
    `If approved, the revised delivery becomes ${data.revisedOutcome.toLowerCase()}.`,
    ``,
    `If this works for you, please confirm approval and I will slot the added work in accordingly.`
  ];

  return lines.join("\n");
}

function buildPaymentNote(data) {
  return `Payment note: ${data.paymentTrigger}. Settlement can be handled in crypto to 0xB3e9568A9cbB624403743340358c85CCce130893 if both sides agree.`;
}

function render() {
  const data = getValues();
  const tone = toneMap[data.tone];

  setActive(angle, tone.angle);
  setActive(summary, buildSummary(data));
  setActive(changeOrder, buildChangeOrder(data, tone));
  setActive(feeNote, buildFeeNote(data));
  setActive(timelineNote, buildTimelineNote(data));
  setActive(approvalMessage, buildApprovalMessage(data));
  setActive(paymentNote, buildPaymentNote(data));
}

function resetOutput() {
  setMuted(angle, "A sharper change-order angle will appear here.");
  setMuted(summary, "The summary line will appear here.");
  setMuted(changeOrder, "The change order draft will appear here.");
  setMuted(feeNote, "The fee note will appear here.");
  setMuted(timelineNote, "The timeline note will appear here.");
  setMuted(approvalMessage, "The approval message will appear here.");
  setMuted(paymentNote, "The payment note will appear here.");
}

function fillSample() {
  Object.entries(samplePreset).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (field) {
      field.value = value;
    }
  });

  render();
}

async function copyText(value, button, idleLabel, successLabel) {
  try {
    await navigator.clipboard.writeText(value);
    button.textContent = successLabel;
  } catch (error) {
    button.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    button.textContent = idleLabel;
  }, 1400);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});

resetButton.addEventListener("click", () => {
  window.setTimeout(resetOutput, 0);
});

sampleButton.addEventListener("click", fillSample);

copyButton.addEventListener("click", () => {
  const payload = [
    "ChangeOrder Lab",
    "",
    `Commercial angle: ${angle.textContent}`,
    "",
    `Summary line: ${summary.textContent}`,
    "",
    "Change order draft:",
    changeOrder.textContent,
    "",
    `Fee note: ${feeNote.textContent}`,
    "",
    `Timeline note: ${timelineNote.textContent}`,
    "",
    "Approval message:",
    approvalMessage.textContent,
    "",
    `Payment note: ${paymentNote.textContent}`
  ].join("\n");

  copyText(payload, copyButton, "Copy all", "Copied");
});

walletButton.addEventListener("click", () => {
  copyText(walletAddress.textContent.trim(), walletButton, "Copy wallet", "Copied");
});

fillSample();
