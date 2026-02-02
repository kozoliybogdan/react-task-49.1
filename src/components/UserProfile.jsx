import { useEffect, useState } from "react"

export default function UserProfile({ userId = 1 }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        let isMounted = true

        async function load() {
            try {
                setLoading(true)
                setError("")
                setUser(null)

                const res = await fetch(
                    `https://jsonplaceholder.typicode.com/users/${userId}`
                )

                if (!res.ok) {
                    throw new Error("Request failed")
                }

                const data = await res.json()

                if (isMounted) setUser(data)
            } catch (e) {
                if (isMounted) setError("Не вдалося завантажити користувача")
            } finally {
                if (isMounted) setLoading(false)
            }
        }

        load()

        return () => {
            isMounted = false
        }
    }, [userId])

    if (loading) return <p>Loading...</p>
    if (error) return <p role="alert">{error}</p>

    return (
        <div>
            <h2>User Profile</h2>
            <p>
                <strong>Name:</strong> {user?.name}
            </p>
            <p>
                <strong>Email:</strong> {user?.email}
            </p>
        </div>
    )
}