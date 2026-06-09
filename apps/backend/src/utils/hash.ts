import { createHash, Hash, scryptSync } from "crypto";
import { v4 } from "uuid";

export class HashGenerator {
  static hashSHA512(input: string): string {
    const hash: Hash = createHash("sha512");
    const cipher = hash.update(input + v4());
    return cipher.digest("hex");
  }

  static hashPassword(pass: string): string {
    return scryptSync(pass, "salt_123321", 64).toString("hex");
  }
}
