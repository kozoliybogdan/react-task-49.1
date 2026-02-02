import { render, screen } from "@testing-library/react"
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import UserProfile from "./UserProfile"

beforeEach(() => {
    vi.restoreAllMocks()
})

afterEach(() => {
    vi.restoreAllMocks()
})

describe("UserProfile async", () => {
    it("показує Loading під час запиту", () => {
        vi.stubGlobal(
            "fetch",
            vi.fn(() => new Promise(() => { }))
        )

        render(<UserProfile userId={1} />)

        expect(screen.getByText("Loading...")).toBeInTheDocument()
    })

    it("показує дані після успішного запиту", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn(() =>
                Promise.resolve({
                    ok: true,
                    json: () =>
                        Promise.resolve({
                            name: "Leanne Graham",
                            email: "leanne@example.com",
                        }),
                })
            )
        )

        render(<UserProfile userId={1} />)

        expect(await screen.findByText(/Leanne Graham/i)).toBeInTheDocument()
        expect(screen.getByText(/leanne@example\.com/i)).toBeInTheDocument()
    })

    it("показує помилку якщо запит невдалий", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn(() =>
                Promise.resolve({
                    ok: false,
                    json: () => Promise.resolve({}),
                })
            )
        )

        render(<UserProfile userId={1} />)

        expect(
            await screen.findByRole("alert")
        ).toHaveTextContent("Не вдалося завантажити користувача")
    })
})