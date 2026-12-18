import { connect, forParent, summarize } from "../src/index.mjs";
const api = connect({
  key: process.env.WORKSPACE_KEY,
  baseUrl: process.env.API_URL,
});
const { groups, rows } = await api.refresh();
console.log(
  JSON.stringify(
    groups.map((group) => ({
      account: group.title,
      ...summarize(forParent(rows, group.id)),
    })),
    null,
    2,
  ),
);
