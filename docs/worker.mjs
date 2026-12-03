import { analyze } from "./engine.mjs";
self.onmessage = ({ data }) => self.postMessage(JSON.parse(analyze(data)));
