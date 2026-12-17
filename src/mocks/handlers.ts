import { http, HttpResponse } from "msw/http";

export const handlers = [
  http.get("/api/orders", () => {
    return HttpResponse.json({
      data: [
        {
          id: "101",
          customerName: "Ana Horvat",
          createdAt: "2026-11-01T09:14:00Z",
          category: "Electronics",
          status: "shipped",
          total: 12900,
        },
      ],
      page: 1,
      pageSize: 25,
      total: 13075,
    });
  }),
];
