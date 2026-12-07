import { onRequestPost as __api_event_ts_onRequestPost } from "/home/user/dave-kav-portfolio/apps/com/functions/api/event.ts"

export const routes = [
    {
      routePath: "/api/event",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_event_ts_onRequestPost],
    },
  ]