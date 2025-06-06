import { DetailComponent } from "@web/components/DetailComponent";
import { beforeEach, describe, expect, vi, test } from "vitest";
import { deepQuerySelectorAll } from "../__helpers__/web.helpers";
beforeEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
});
describe("DetailComponent", () => {
    test("should not render any div's ", () => {
        // Arrange
        const component: DetailComponent = new DetailComponent();
        document.body.append(component);
        const result: HTMLElement[] = deepQuerySelectorAll(document, "div");
        // Act / Assert
        expect(result.length).toEqual(0);
    });
});
