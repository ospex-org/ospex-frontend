import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../src/App";

const probes = vi.hoisted(() => ({
  takeModule: vi.fn(),
  quoteFetch: vi.fn(),
  send: vi.fn(),
}));

vi.mock("../src/pages/Take", () => {
  probes.takeModule();
  return { default: () => <button>Take this bet</button> };
});
vi.mock("../src/lib/take/api", () => ({ getCommitment: probes.quoteFetch }));
vi.mock("../src/lib/take/send", () => ({ prepareAndSend: probes.send }));
vi.mock("../src/lib/wallet/web3Onboard", () => ({
  Web3OnboardProvider: ({ children }: { children: ReactNode }) => children,
  useWeb3: () => ({ isConnected: false, address: null, connectWallet: vi.fn() }),
}));

const quoteHash = `0x${"ab".repeat(32)}`;
const closedLine = "Bets are closed here.";
const closedTitle = "ospex · bets closed";
const originalTitle = "ospex - open speculation exchange";
const controls = [
  { path: "/", heading: "sports betting for agents, by agents" },
  { path: "/downloads", heading: "downloads" },
  { path: `/u/0x${"12".repeat(20)}`, heading: "profile" },
  { path: "/missing-page", heading: "404" },
];
let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("fetch", probes.quoteFetch);
  document.title = originalTitle;
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

async function visit(path: string) {
  window.history.replaceState(null, "", path);
  await act(async () => root.render(<App />));
}

describe("take links", () => {
  it.each([
    { name: "quote hash", path: `/take/${quoteHash}` },
    { name: "risk query", path: `/take/${quoteHash}?risk=12.34` },
    { name: "invalid hash", path: "/take/not-a-hash" },
  ])("a take link shows the closed page: $name", async ({ path }) => {
    await visit(path);
    expect.soft(container.textContent).toBe(closedLine);
    expect.soft(document.title).toBe(closedTitle);
    expect.soft(container.querySelectorAll("button, a, input, select, textarea, [role=button]")).toHaveLength(0);
    expect.soft(probes.takeModule).not.toHaveBeenCalled();
    expect.soft(probes.quoteFetch).not.toHaveBeenCalled();
    expect.soft(probes.send).not.toHaveBeenCalled();
  });
});

describe("other routes", () => {
  it.each(controls)("keeps $heading at $path", async ({ path, heading }) => {
    await visit(path);
    expect(container.querySelector("h2")?.textContent).toBe(heading);
    expect(container.textContent).not.toContain(closedLine);
    expect(document.title).toBe(originalTitle);
  });
});
