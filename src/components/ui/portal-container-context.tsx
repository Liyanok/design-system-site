import * as React from "react"

const PortalContainerContext = React.createContext<HTMLElement | null>(null)

/** האלמנט שבתוכו נפתחות הרשימות. כשאין Provider, הן נפתחות ב-body */
const PortalContainerProvider = PortalContainerContext.Provider
/** undefined ולא null: ב-Base UI, null אומר שהאלמנט עוד לא מוכן, והרשימה לא נפתחת */
const usePortalContainer = () => React.useContext(PortalContainerContext) ?? undefined

export { PortalContainerProvider, usePortalContainer }
