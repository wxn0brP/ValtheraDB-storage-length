import { ValtheraClass } from "@wxn0brp/db-core";
import { LengthAdapter } from "./adapter.js";
export function createLengthValthera(opts) {
    return new ValtheraClass({
        adapter: new LengthAdapter(opts),
    });
}
export const DYNAMIC = {
    def: (opts) => new LengthAdapter(opts),
};
