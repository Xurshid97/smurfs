exports.httpHandler = {
  endpoints: [
    {
      method: "GET",
      path: "flag",
      handle: function handle(ctx) {
        let requestParam = ctx.request.getParameter("flag");

        ctx.response.json({ flag: requestParam });
      },
    },
  ],
};
