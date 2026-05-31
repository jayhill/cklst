import { describe, expect, it } from "vitest";
import { tableName } from "../src/components/names";

describe("infra naming", () => {
  it("builds stage-specific table name", () => {
    expect(tableName("demo-project", "dev")).toBe("demo-project-dev");
  });
});
