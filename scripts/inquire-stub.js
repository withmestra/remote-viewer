// SPDX-License-Identifier: AGPL-3.0-only
// Replaces @protobufjs/inquire (which calls eval) in the bundle: the only optional module protobufjs looks up is "long".
export default function inquire() { return null; }
