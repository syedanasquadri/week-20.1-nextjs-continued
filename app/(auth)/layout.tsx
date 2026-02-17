import { ReactNode } from "react"

export default function({children}: {
    children: ReactNode
}) {
    return <div>
        <div>header</div>
        <div>{children}</div>
        <div>footer</div>
    </div>
}